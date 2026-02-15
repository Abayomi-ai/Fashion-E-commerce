const mongoose = require('mongoose');

// Schema definition for Orders
const orderSchema = mongoose.Schema({
    // The user who placed the order
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    // List of products included in the order
    orderItems: [
        {
            name: { type: String, required: true },
            qty: { type: Number, required: true },
            image: { type: String, required: true },
            price: { type: Number, required: true },
            // Reference to the actual Product document
            product: {
                type: mongoose.Schema.Types.ObjectId,
                required: true,
                ref: 'Product',
            },
            size: { type: String, required: true },
            color: { type: String },
        }
    ],
    // Delivery information
    shippingAddress: {
        address: { type: String, required: true },
        city: { type: String, required: true },
        postalCode: { type: String, required: true },
        country: { type: String, required: true },
    },
    // Selected payment option (Stripe or Bank Transfer)
    paymentMethod: {
        type: String,
        required: true,
    },
    // Data returned by payment gateway (Stripe)
    paymentResult: {
        id: { type: String },
        status: { type: String },
        update_time: { type: String },
        email_address: { type: String },
    },
    // Computed price fields
    itemsPrice: {
        type: Number,
        required: true,
        default: 0.0,
    },
    taxPrice: {
        type: Number,
        required: true,
        default: 0.0,
    },
    shippingPrice: {
        type: Number,
        required: true,
        default: 0.0,
    },
    totalPrice: {
        type: Number,
        required: true,
        default: 0.0,
    },
    // Payment status flags
    isPaid: {
        type: Boolean,
        required: true,
        default: false,
    },
    paidAt: {
        type: Date,
    },
    // Delivery status flags
    isDelivered: {
        type: Boolean,
        required: true,
        default: false,
    },
    deliveredAt: {
        type: Date,
    },
    // Receipt status (Consumer side confirmation)
    isReceived: {
        type: Boolean,
        required: true,
        default: false,
    },
    receivedAt: {
        type: Date,
    },
    // Manual payment (Bank Transfer) fields
    paymentScreenshot: {
        type: String, // Stored file path to the uploaded proof
    },
    paymentVerified: {
        type: Boolean, // Flag for admin manual verification
        default: false,
    },
    // Manual payment rejection fields
    paymentRejected: {
        type: Boolean,
        default: false,
    },
    paymentRejectionReason: {
        type: String,
    },
    // Jumia-style granular shipping status
    shippingStatus: {
        type: String,
        required: true,
        enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Received'],
        default: 'Pending',
    },
    // Custom timeline set by admin (e.g., "in 12 days", "next week")
    estimatedDelivery: {
        type: String,
    },
}, {
    timestamps: true,
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
