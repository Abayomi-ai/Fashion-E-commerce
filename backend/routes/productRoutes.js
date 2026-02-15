const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProductById,
    deleteProduct,
    updateProduct,
    createProduct,
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware');

const upload = require('../middleware/productUploadMiddleware');

/**
 * Product Routes
 */

// Image upload (Admin only)
router.route('/upload').post(protect, admin, upload.single('image'), (req, res) => {
    res.send(`/${req.file.path.replace(/\\/g, '/')}`);
});

// Global product access (Public) and creation (Admin)
router.route('/')
    .get(getProducts)
    .post(protect, admin, createProduct);

// Specific product operations
router.route('/:id')
    .get(getProductById) // Public
    .delete(protect, admin, deleteProduct) // Admin
    .put(protect, admin, updateProduct);  // Admin

module.exports = router;
