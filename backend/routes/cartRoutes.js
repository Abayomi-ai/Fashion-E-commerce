const express = require('express');
const router = express.Router();
const {
    getCart,
    addToCart,
    removeFromCart,
    syncCart,
    clearCart,
} = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

/**
 * Shopping Cart Routes (All Private)
 */

// Fetch, Add, or Clear initial cart
router.route('/')
    .get(protect, getCart)
    .post(protect, addToCart)
    .delete(protect, clearCart);

// Synchronize guest cart (local storage) with database on login
router.post('/sync', protect, syncCart);

// Delete specific item from cart
router.route('/:id').delete(protect, removeFromCart);

module.exports = router;
