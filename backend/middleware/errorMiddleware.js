/**
 * Middleware to handle 404 Not Found errors
 */
const notFound = (req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error); // Forward error to the global handler
};

/**
 * Global Error Handler Middleware
 * @param {Error} err - The error object
 */
const errorHandler = (err, req, res, next) => {
    // Default to 500 if status code is not explicitly set
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        // Include stack trace only during development for security
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
};

module.exports = { notFound, errorHandler };
