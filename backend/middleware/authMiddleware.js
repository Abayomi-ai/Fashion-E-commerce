const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/User');

/**
 * Middleware to protect routes from unauthorized access
 * Verifies JWT token in the Authorization header
 */
const protect = asyncHandler(async (req, res, next) => {
    let token;

    // Check if Authorization header exists and starts with 'Bearer'
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // Extract token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token using JWT_SECRET
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Fetch user from DB (excluding password) and attach to request object
            req.user = await User.findById(decoded.id).select('-password');

            next(); // Proceed to next middleware/controller
        } catch (error) {
            console.error(error);
            res.status(401);
            throw new Error('Not authorized, token failed');
        }
    }

    // Default error if no token is found
    if (!token) {
        res.status(401);
        throw new Error('Not authorized, no token');
    }
});

/**
 * Middleware to restrict access to administrators only
 */
const admin = (req, res, next) => {
    // Check if user is logged in and is an admin
    if (req.user && req.user.isAdmin) {
        next();
    } else {
        res.status(401);
        throw new Error('Not authorized as an admin');
    }
};

module.exports = { protect, admin };
