const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');

/**
 * @desc    Get the cart items for the logged-in user
 * @route   GET /api/cart
 * @access  Private
 */
const getCart = asyncHandler(async (req, res) => {
    // Find the cart document associated with the user ID
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
        res.json(cart.cartItems);
    } else {
        res.json([]); // Return empty array if no cart exists yet
    }
});

/**
 * @desc    Add a product to the cart or update its quantity
 * @route   POST /api/cart
 * @access  Private
 */
const addToCart = asyncHandler(async (req, res) => {
    const { product, name, image, price, qty, size, color } = req.body;

    // Look for an existing cart for this user
    let cart = await Cart.findOne({ user: req.user._id });

    if (cart) {
        // Find if the specific product (with matching ID, size, and color) is already in the cart
        const itemIndex = cart.cartItems.findIndex(p => {
            const isMatch = p.product.toString() === product.toString() &&
                p.size.toString() === (size || '').toString() &&
                (p.color || '').toString() === (color || '').toString();
            if (isMatch) console.log(`[Cart] Match found at index ${cart.cartItems.indexOf(p)}`);
            return isMatch;
        });

        console.log(`[Cart] AddToCart: product=${product}, size=${size}, color=${color}, qty=${qty}, index=${itemIndex}`);

        if (itemIndex > -1) {
            // If item exists, increment its quantity
            cart.cartItems[itemIndex].qty += Number(qty);
        } else {
            // If item is new, push it to the cartItems array
            cart.cartItems.push({ product, name, image, price, qty: Number(qty), size, color });
        }
        await cart.save(); // Persist changes to MongoDB
        res.json(cart.cartItems);
    } else {
        // If no cart exists, create a new one with the item
        const newCart = await Cart.create({
            user: req.user._id,
            cartItems: [{ product, name, image, price, qty: Number(qty), size, color }],
        });
        res.status(201).json(newCart.cartItems);
    }
});

/**
 * @desc    Remove an item from the user's cart
 * @route   DELETE /api/cart/:id
 * @access  Private
 */
const removeFromCart = asyncHandler(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id });

    if (cart) {
        // Filter out the item with the matching product ID
        // Note: For variation support, we might need to filter by size/color too, 
        // but currently the frontend only sends the product ID for removal.
        // Let's stick to .toString() for ID safety.
        cart.cartItems = cart.cartItems.filter((item) => item.product.toString() !== req.params.id.toString());
        await cart.save();
        res.json(cart.cartItems);
    } else {
        res.status(404);
        throw new Error('Cart not found');
    }
});

/**
 * @desc    Synchronize local (guest) cart with database-stored cart on login
 * @route   POST /api/cart/sync
 * @access  Private
 */
const syncCart = asyncHandler(async (req, res) => {
    const { cartItems } = req.body; // Array of items from frontend localStorage

    let cart = await Cart.findOne({ user: req.user._id });

    if (cart) {
        // Merge logic: Add local items to DB cart if they don't exist, or increment quantity
        for (const item of cartItems) {
            const itemIndex = cart.cartItems.findIndex(p =>
                p.product.toString() === item.product.toString() &&
                p.size.toString() === (item.size || '').toString() &&
                (p.color || '').toString() === (item.color || '').toString()
            );
            if (itemIndex === -1) {
                cart.cartItems.push(item); // New item from local storage
            } else {
                // Increment quantity if item exists in both
                cart.cartItems[itemIndex].qty += Number(item.qty);
            }
        }
        await cart.save();
        res.json(cart.cartItems);
    } else {
        // If no DB cart exists, create it using the local cart items
        const newCart = await Cart.create({
            user: req.user._id,
            cartItems: cartItems,
        });
        res.status(201).json(newCart.cartItems);
    }
});

/**
 * @desc    Clear all items from the user's cart
 * @route   DELETE /api/cart
 * @access  Private
 */
const clearCart = asyncHandler(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id });

    if (cart) {
        cart.cartItems = [];
        await cart.save();
        res.json({ message: 'Cart cleared' });
    } else {
        res.json({ message: 'Cart already empty' });
    }
});

module.exports = { getCart, addToCart, removeFromCart, syncCart, clearCart };
