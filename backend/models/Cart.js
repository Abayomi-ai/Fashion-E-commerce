const mongoose = require('mongoose');

// Schema definition for Shopping Carts
const cartSchema = mongoose.Schema({
    // Reference to the User owner of this cart
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    // Array of items currently in the cart
    cartItems: [
        {
            // Reference to the actual Product document
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true,
            },
            name: { type: String, required: true },
            image: { type: String, required: true },
            price: { type: Number, required: true },
            qty: { type: Number, required: true, default: 1 },
            size: { type: String, required: true },
            color: { type: String },
        }
    ],
}, {
    // Automatically manage createdAt and updatedAt fields
    timestamps: true,
});

const Cart = mongoose.model('Cart', cartSchema);

module.exports = Cart;
