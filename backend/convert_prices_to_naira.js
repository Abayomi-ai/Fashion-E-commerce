const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

/**
 * Script to convert all product prices from USD to Naira (₦)
 * using a conversion rate (e.g., 750).
 */
const convertToNaira = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected for price conversion...');

        const rate = 750;
        const products = await Product.find({});

        console.log(`Converting ${products.length} products...`);

        for (const product of products) {
            const oldPrice = product.price;
            // Round to a clean number in Naira
            product.price = Math.round(oldPrice * rate);
            await product.save();
            console.log(`Updated "${product.name}": $${oldPrice} -> ₦${product.price}`);
        }

        console.log('Successfully converted all prices to Naira!');
        process.exit();
    } catch (error) {
        console.error('Error during conversion:', error);
        process.exit(1);
    }
};

convertToNaira();
