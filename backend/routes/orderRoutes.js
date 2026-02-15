const express = require('express');
const router = express.Router();
const {
    addOrderItems,
    getOrderById,
    updateOrderToPaid,
    updateOrderToDelivered,
    updateOrderToShipped,
    getMyOrders,
    getOrders,
    uploadPaymentScreenshot,
    verifyPayment,
    updateOrderToReceived,
    rejectPayment,
    updateOrderEstimate,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

/**
 * Order Routes
 */

// Create order (Private) or Get all orders (Admin)
router.route('/')
    .post(protect, addOrderItems)
    .get(protect, admin, getOrders);

// Get orders for the current logged-in user
router.route('/myorders').get(protect, getMyOrders);

// Operations on a specific order
router.route('/:id').get(protect, getOrderById);

// Payment and delivery lifecycle
router.route('/:id/pay').put(protect, updateOrderToPaid);
router.route('/:id/ship').put(protect, admin, updateOrderToShipped);
router.route('/:id/deliver').put(protect, admin, updateOrderToDelivered);

// Manual payment confirmation (Bank Transfer)
router.route('/:id/upload-payment').post(protect, upload.single('screenshot'), uploadPaymentScreenshot);
router.route('/:id/verify-payment').put(protect, admin, verifyPayment);
router.route('/:id/reject-payment').put(protect, admin, rejectPayment);
router.route('/:id/estimate').put(protect, admin, updateOrderEstimate);

// Consumer side receipt confirmation
router.route('/:id/receive').put(protect, updateOrderToReceived);

module.exports = router;
