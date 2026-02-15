const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const adjustPrices = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected for price adjustment...');

        const products = await Product.find({});
        console.log(`Adjusting ${products.length} products...`);

        for (const product of products) {
            const oldPrice = product.price;
            let newPrice;

            // Logic to scale prices into a "premium" but varied range (2000 - 15000)
            // If the price is very high (from the 750x multiplier), we'll bring it to a sensible range
            if (oldPrice > 100000) {
                newPrice = 8000 + Math.floor(Math.random() * 7000); // 8k - 15k
            } else if (oldPrice > 50000) {
                newPrice = 4500 + Math.floor(Math.random() * 4500); // 4.5k - 9k
            } else if (oldPrice > 20000) {
                newPrice = 3000 + Math.floor(Math.random() * 3000); // 3k - 6k
            } else {
                newPrice = 2000 + Math.floor(Math.random() * 2000); // 2k - 4k
            }

            // Make it look "cleaner" like 2900, 3995, etc.
            const endings = [0, 0, 0, 95, 99, 500, 900, 200, 100];
            const ending = endings[Math.floor(Math.random() * endings.length)];

            // Adjust to the nearest hundred and add the ending
            newPrice = Math.floor(newPrice / 100) * 100 + (ending > 100 ? 0 : ending);
            if (ending >= 100) newPrice = Math.floor(newPrice / 1000) * 1000 + (ending === 500 ? 500 : ending === 900 ? 900 : 0);

            // Ensure minimum 2000
            if (newPrice < 2000) newPrice = 2000 + (Math.random() > 0.5 ? 900 : 0);

            product.price = newPrice;
            await product.save();
            console.log(`Updated "${product.name}": ₦${oldPrice} -> ₦${product.price}`);
        }

        console.log('Successfully adjusted all prices to premium Naira range!');
        process.exit();
    } catch (error) {
        console.error('Error during adjustment:', error);
        process.exit(1);
    }
};

adjustPrices();
