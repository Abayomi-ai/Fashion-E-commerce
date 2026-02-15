const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

const connectDB = require('./config/db');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB database
connectDB();

const app = express();

/**
 * Global Middleware
 */
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Body parser for JSON data

// Custom request logger: Logs every incoming request to the console
app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

/**
 * Route Definitions
 */
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payment', paymentRoutes);

/**
 * Static Assets
 */
// Serve uploaded files (like payment screenshots) as static assets
app.use('/uploads', express.static('uploads'));

// Health check route
app.get('/', (req, res) => {
    res.send('API is running...');
});

/**
 * Error Handling Middleware
 */
app.use(notFound); // Catch-all for undefined routes
app.use(errorHandler); // Global error formatter

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.log(`Error: ${err.message}`);
    // Close server & exit process
    // server.close(() => process.exit(1));
});

process.on('uncaughtException', (err) => {
    console.log(`Uncaught Exception: ${err.message}`);
    // process.exit(1);
});

const PORT = process.env.PORT || 5000;

// Start the server
const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
