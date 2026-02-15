const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

/**
 * Script to seed products with premium ratings (4.0 - 5.0)
 * and realistic "Verified Review" counts.
 */
const seedRatings = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected for rating seeding...');

        const products = await Product.find({});
        console.log(`Seeding ratings for ${products.length} products...`);

        for (const product of products) {
            // Generate a premium rating between 4.1 and 5.0
            const randomRating = (4 + Math.random()).toFixed(1);
            // Generate a realistic review count (8 - 45 reviews)
            const randomReviews = 8 + Math.floor(Math.random() * 38);

            product.rating = Number(randomRating);
            product.numReviews = randomReviews;

            await product.save();
            console.log(`Updated "${product.name}": ⭐${product.rating} (${product.numReviews} Reviews)`);
        }

        console.log('Successfully seeded premium ratings and review counts!');
        process.exit();
    } catch (error) {
        console.error('Error during rating seeding:', error);
        process.exit(1);
    }
};

seedRatings();
