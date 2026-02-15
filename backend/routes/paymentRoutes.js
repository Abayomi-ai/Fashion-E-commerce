const express = require('express');
const router = express.Router();
const { createPaymentIntent } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

/**
 * Payment Routes
 */

// Initiate a Stripe payment session
router.post('/create-payment-intent', protect, createPaymentIntent);

module.exports = router;
