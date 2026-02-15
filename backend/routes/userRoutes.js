const express = require('express');
const router = express.Router();
const {
    authUser,
    registerUser,
    getUserProfile,
    updateUserProfile,
    getUsers,
    deleteUser,
    forgotPassword,
    resetPassword,
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

/**
 * User Routes
 */

// Global user management: Register (Public) and Get All Users (Admin)
router.route('/')
    .post(registerUser)
    .get(protect, admin, getUsers);

// Authentication and session management
router.post('/login', authUser);

// Password recovery flow
router.post('/forgotpassword', forgotPassword);
router.post('/resetpassword/:token', resetPassword);

// Personal profile management (Private)
router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);

// Specific user management (Admin)
router.route('/:id').delete(protect, admin, deleteUser);

module.exports = router;
