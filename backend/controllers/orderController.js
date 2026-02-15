const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const {
    sendPaymentVerifiedEmail,
    sendPaymentRejectedEmail,
    sendOrderProcessingEmail,
    sendOrderShippedEmail
} = require('../utils/sendEmail');

/**
 * @desc    Create new order
 * @route   POST /api/orders
 * @access  Private
 * @body    orderItems, shippingAddress, paymentMethod, itemsPrice, taxPrice, shippingPrice, totalPrice
 */
const addOrderItems = asyncHandler(async (req, res) => {
    const {
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
    } = req.body;

    // Check if order has items
    if (orderItems && orderItems.length === 0) {
        res.status(400);
        throw new Error('No order items');
    } else {
        // Initialize new order document
        const order = new Order({
            orderItems,
            user: req.user._id, // Assign order to logged-in user
            shippingAddress,
            paymentMethod,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
        });

        // Save order to database
        const createdOrder = await order.save();

        res.status(201).json(createdOrder);
    }
});

/**
 * @desc    Get order by ID (with user info)
 * @route   GET /api/orders/:id
 * @access  Private
 */
const getOrderById = asyncHandler(async (req, res) => {
    // Fetch order and populate user name and email fields
    const order = await Order.findById(req.params.id).populate(
        'user',
        'name email'
    );

    if (order) {
        res.json(order);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});

/**
 * @desc    Update order state to "Paid" (Automatic Gateway payment)
 * @route   PUT /api/orders/:id/pay
 * @access  Private
 */
const updateOrderToPaid = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (order) {
        // Record payment timestamps and details from gateway
        order.isPaid = true;
        order.paidAt = Date.now();
        order.paymentResult = {
            id: req.body.id,
            status: req.body.status,
            update_time: req.body.update_time,
            email_address: req.body.email_address,
        };

        // Jumia-style: Move to Processing state
        order.shippingStatus = 'Processing';
        // Potential custom estimate from client (e.g. Stripe checkout metadata if implemented)
        if (req.body.estimatedDelivery) {
            order.estimatedDelivery = req.body.estimatedDelivery;
        }

        const updatedOrder = await order.save();

        // Send Jumia-style "delivered in 2 days" email
        if (order.isPaid) {
            try {
                const targetEmail = order.paymentResult?.email_address || req.user?.email;
                if (targetEmail) {
                    await sendOrderProcessingEmail(targetEmail, 'Customer', order._id, order.estimatedDelivery);
                }
            } catch (err) {
                console.error('Email error during paid update:', err);
            }
        }

        res.json(updatedOrder);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});

/**
 * @desc    Update order state to "Shipped" (Admin only)
 * @route   PUT /api/orders/:id/ship
 * @access  Private/Admin
 */
const updateOrderToShipped = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (order) {
        order.shippingStatus = 'Shipped';
        const updatedOrder = await order.save();

        // Send Jumia-style "delivered shortly" email
        try {
            await sendOrderShippedEmail(order.user.email, order.user.name, order._id);
        } catch (error) {
            console.error('Shipping email error:', error);
        }

        res.json(updatedOrder);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});

/**
 * @desc    Update order state to "Delivered" (Admin only)
 * @route   PUT /api/orders/:id/deliver
 * @access  Private/Admin
 */
const updateOrderToDelivered = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (order) {
        order.isDelivered = true;
        order.deliveredAt = Date.now(); // Record delivery time
        order.shippingStatus = 'Delivered';

        const updatedOrder = await order.save();

        res.json(updatedOrder);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});

/**
 * @desc    Get orders for the logged-in user
 * @route   GET /api/orders/myorders
 * @access  Private
 */
const getMyOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
});

/**
 * @desc    Get all orders (Admin only)
 * @route   GET /api/orders
 * @access  Private/Admin
 */
const getOrders = asyncHandler(async (req, res) => {
    console.log('getOrders controller called');
    try {
        // Fetch all orders and populate basic user details
        const orders = await Order.find({}).populate('user', 'name').sort({ createdAt: -1 });
        console.log(`Found ${orders.length} orders`);
        res.json(orders);
    } catch (error) {
        console.error('Error in getOrders:', error);
        throw error;
    }
});

/**
 * @desc    Upload manual payment screenshot (Bank Transfer)
 * @route   POST /api/orders/:id/payment-screenshot
 * @access  Private
 */
const uploadPaymentScreenshot = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (order) {
        // Security: Ensure the order belongs to the requester
        if (order.user.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to upload payment for this order');
        }

        if (!req.file) {
            res.status(400);
            throw new Error('No file uploaded');
        }

        order.paymentScreenshot = req.file.path; // Save local path to database

        // Reset rejection status on re-upload
        order.paymentRejected = false;
        order.paymentRejectionReason = undefined;

        const updatedOrder = await order.save();

        res.json({
            message: 'Payment screenshot uploaded successfully',
            order: updatedOrder
        });
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});

/**
 * @desc    Manually verify payment (Bank Transfer - Admin)
 * @route   PUT /api/orders/:id/verify-payment
 * @access  Private/Admin
 */
const verifyPayment = asyncHandler(async (req, res) => {
    const { estimatedDelivery } = req.body;
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (order) {
        // Admin manually confirms they received the funds
        order.isPaid = true;
        order.paidAt = Date.now();
        order.paymentVerified = true;

        // Jumia-style: Move to Processing state
        order.shippingStatus = 'Processing';

        // Set custom estimate if provided by admin
        if (estimatedDelivery) {
            order.estimatedDelivery = estimatedDelivery;
        }

        const updatedOrder = await order.save();

        // Send Jumia-style "delivered in X days" email
        try {
            await sendOrderProcessingEmail(order.user.email, order.user.name, order._id, order.estimatedDelivery);
        } catch (err) {
            console.error('Email error during verification:', err);
        }

        res.json(updatedOrder);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});

/**
 * @desc    Update order state to "Received" (Consumer side confirmation)
 * @route   PUT /api/orders/:id/receive
 * @access  Private
 */
const updateOrderToReceived = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (order) {
        // Ensure the order belongs to the requester
        if (order.user.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to confirm receipt for this order');
        }

        order.isReceived = true;
        order.receivedAt = Date.now();
        order.shippingStatus = 'Received';

        const updatedOrder = await order.save();
        res.json(updatedOrder);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});

/**
 * @desc    Reject manual payment proof (Bank Transfer - Admin)
 * @route   PUT /api/orders/:id/reject-payment
 * @access  Private/Admin
 */
const rejectPayment = asyncHandler(async (req, res) => {
    const { reason } = req.body;
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (order) {
        order.paymentRejected = true;
        order.paymentRejectionReason = reason || 'No reason specified.';
        order.paymentScreenshot = null; // Clear the rejected screenshot path to allow re-upload

        const updatedOrder = await order.save();

        // Notify user about rejection
        try {
            await sendPaymentRejectedEmail(
                order.user.email,
                order.user.name,
                order._id,
                order.paymentRejectionReason
            );
        } catch (error) {
            console.error('Email sending error (Rejection):', error);
        }

        res.json(updatedOrder);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});

/**
 * @desc    Update order delivery estimate (Admin only)
 * @route   PUT /api/orders/:id/estimate
 * @access  Private/Admin
 */
const updateOrderEstimate = asyncHandler(async (req, res) => {
    const { estimatedDelivery } = req.body;
    const order = await Order.findById(req.params.id);

    if (order) {
        order.estimatedDelivery = estimatedDelivery;
        const updatedOrder = await order.save();
        res.json(updatedOrder);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});

module.exports = {
    addOrderItems,
    getOrderById,
    updateOrderToPaid,
    updateOrderToShipped,
    updateOrderToDelivered,
    getMyOrders,
    getOrders,
    uploadPaymentScreenshot,
    verifyPayment,
    updateOrderToReceived,
    rejectPayment,
    updateOrderEstimate,
};
