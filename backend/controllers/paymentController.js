const Stripe = require('stripe');
// Initialize Stripe with the secret key from environment variables
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * @desc    Create a Stripe Payment Intent
 * @route   POST /api/payment/create-intent
 * @access  Private
 */
const createPaymentIntent = async (req, res) => {
    const { amount } = req.body; // Total order amount in cents

    try {
        // Create a PaymentIntent with the specified amount and currency
        const paymentIntent = await stripe.paymentIntents.create({
            amount, // e.g., 2000 for $20.00
            currency: 'usd',
            payment_method_types: ['card'], // Default to card payments
        });

        // Send the clientSecret back to the frontend to complete the payment
        res.send({
            clientSecret: paymentIntent.client_secret,
        });
    } catch (error) {
        // Handle Stripe API errors
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createPaymentIntent };
