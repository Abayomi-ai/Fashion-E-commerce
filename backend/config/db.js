const mongoose = require('mongoose');

/**
 * Establishment of Mongoose connection to MongoDB
 */
const connectDB = async () => {
    try {
        // Attempt to connect using the URI provided in environment variables
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        // Exit process with failure if connection fails
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
