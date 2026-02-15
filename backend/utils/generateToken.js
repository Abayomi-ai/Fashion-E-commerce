const jwt = require('jsonwebtoken');

/**
 * Utility to generate a JSON Web Token (JWT) for user authentication
 * @param {string} id - The MongoDB user ID to encode in the token
 * @returns {string} - The signed JWT string
 */
const generateToken = (id) => {
    // Sign the token with the secret key and set 30-day expiration
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

module.exports = generateToken;
