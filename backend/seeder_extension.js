const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const newProducts = [
    // Men
    { name: 'Classic Leather Jacket', image: '/images/men_1.jpg', description: 'A timeless brown leather jacket.', category: 'Men', price: 149.99, countInStock: 5, rating: 4.8, numReviews: 12, sizes: ['S', 'M', 'L', 'XL'], colors: ['Brown'], isFeatured: true },
    { name: 'Olive Chinos', image: '/images/men_2.jpg', description: 'Comfortable and stylish olive chinos.', category: 'Men', price: 49.99, countInStock: 15, rating: 4.5, numReviews: 8, sizes: ['30', '32', '34', '36'], colors: ['Olive'], isFeatured: false },
    { name: 'White Dress Shirt', image: '/images/men_3.jpg', description: 'Crisp white shirt for formal occasions.', category: 'Men', price: 39.99, countInStock: 20, rating: 4.6, numReviews: 10, sizes: ['S', 'M', 'L', 'XL'], colors: ['White'], isFeatured: false },
    { name: 'Charcoal Wool Coat', image: '/images/men_4.jpg', description: 'Warm charcoal wool coat for winter.', category: 'Men', price: 199.99, countInStock: 3, rating: 4.9, numReviews: 5, sizes: ['M', 'L', 'XL'], colors: ['Charcoal'], isFeatured: true },
    { name: 'Navy Polo Shirt', image: '/images/men_5.jpg', description: 'Classic navy polo for casual outings.', category: 'Men', price: 29.99, countInStock: 25, rating: 4.3, numReviews: 15, sizes: ['S', 'M', 'L', 'XL'], colors: ['Navy'], isFeatured: false },
    { name: 'Slim Fit Blazer', image: '/images/men_6.jpg', description: 'Elegant slim fit blazer in grey.', category: 'Men', price: 89.99, countInStock: 7, rating: 4.7, numReviews: 9, sizes: ['38', '40', '42'], colors: ['Grey'], isFeatured: true },
    { name: 'Graphic Tee', image: '/images/men_7.jpg', description: 'Cool graphic tee with modern print.', category: 'Men', price: 19.99, countInStock: 50, rating: 4.2, numReviews: 30, sizes: ['S', 'M', 'L', 'XL'], colors: ['Black'], isFeatured: false },
    { name: 'Cargo Shorts', image: '/images/men_8.jpg', description: 'Durable cargo shorts for summer.', category: 'Men', price: 34.99, countInStock: 12, rating: 4.4, numReviews: 7, sizes: ['30', '32', '34'], colors: ['Khaki'], isFeatured: false },
    { name: 'Denim Jacket', image: '/images/men_9.jpg', description: 'Sturdy blue denim jacket.', category: 'Men', price: 69.99, countInStock: 10, rating: 4.5, numReviews: 11, sizes: ['S', 'M', 'L'], colors: ['Blue'], isFeatured: false },
    { name: 'V-neck Sweater', image: '/images/men_10.jpg', description: 'Soft V-neck sweater in burgundy.', category: 'Men', price: 44.99, countInStock: 8, rating: 4.6, numReviews: 14, sizes: ['S', 'M', 'L'], colors: ['Burgundy'], isFeatured: false },

    // Women
    { name: 'Silk Blouse', image: '/images/women_1.jpg', description: 'Elegant silk blouse in cream.', category: 'Women', price: 79.99, countInStock: 10, rating: 4.7, numReviews: 12, sizes: ['S', 'M', 'L'], colors: ['Cream'], isFeatured: true },
    { name: 'High-waisted Skirt', image: '/images/women_2.jpg', description: 'Chic high-waisted black skirt.', category: 'Women', price: 45.99, countInStock: 15, rating: 4.5, numReviews: 9, sizes: ['S', 'M', 'L'], colors: ['Black'], isFeatured: false },
    { name: 'Wrap Dress', image: '/images/women_3.jpg', description: 'Stylish wrap dress in floral print.', category: 'Women', price: 69.99, countInStock: 8, rating: 4.8, numReviews: 15, sizes: ['S', 'M', 'L'], colors: ['Floral'], isFeatured: true },
    { name: 'Cashmere Cardigan', image: '/images/women_4.jpg', description: 'Luxurious cashmere cardigan.', category: 'Women', price: 129.99, countInStock: 5, rating: 4.9, numReviews: 7, sizes: ['S', 'M', 'L'], colors: ['Beige'], isFeatured: true },
    { name: 'Oversized Blazer', image: '/images/women_5.jpg', description: 'Trendy oversized blazer in camel.', category: 'Women', price: 89.99, countInStock: 6, rating: 4.6, numReviews: 10, sizes: ['M', 'L'], colors: ['Camel'], isFeatured: false },
    { name: 'Printed Trousers', image: '/images/women_6.jpg', description: 'Flowy printed trousers for summer.', category: 'Women', price: 49.99, countInStock: 12, rating: 4.4, numReviews: 8, sizes: ['S', 'M', 'L'], colors: ['Print'], isFeatured: false },
    { name: 'Knit Top', image: '/images/women_7.jpg', description: 'Cosy knit top in pastel pink.', category: 'Women', price: 39.99, countInStock: 20, rating: 4.5, numReviews: 11, sizes: ['S', 'M', 'L'], colors: ['Pink'], isFeatured: false },
    { name: 'Trench Coat', image: '/images/women_8.jpg', description: 'Classic beige trench coat.', category: 'Women', price: 159.99, countInStock: 4, rating: 4.8, numReviews: 6, sizes: ['S', 'M', 'L'], colors: ['Beige'], isFeatured: true },
    { name: 'Maxi Skirt', image: '/images/women_9.jpg', description: 'Elegant flowy maxi skirt.', category: 'Women', price: 54.99, countInStock: 10, rating: 4.7, numReviews: 13, sizes: ['S', 'M', 'L'], colors: ['Blue'], isFeatured: false },
    { name: 'Cocktail Dress', image: '/images/women_10.jpg', description: 'Elegant black cocktail dress.', category: 'Women', price: 99.99, countInStock: 7, rating: 4.9, numReviews: 9, sizes: ['S', 'M'], colors: ['Black'], isFeatured: true },

    // Accessories
    { name: 'Minimalist Watch', image: '/images/acc_1.jpg', description: 'Sleek minimalist watch with silver band.', category: 'Accessories', price: 99.99, countInStock: 10, rating: 4.8, numReviews: 15, sizes: ['One Size'], colors: ['Silver'], isFeatured: true },
    { name: 'Leather Wallet', image: '/images/acc_2.jpg', description: 'Genuine black leather wallet.', category: 'Accessories', price: 49.99, countInStock: 25, rating: 4.6, numReviews: 20, sizes: ['One Size'], colors: ['Black'], isFeatured: false },
    { name: 'Sunglasses', image: '/images/acc_3.jpg', description: 'Classic aviator sunglasses.', category: 'Accessories', price: 79.99, countInStock: 15, rating: 4.7, numReviews: 18, sizes: ['One Size'], colors: ['Gold'], isFeatured: true },
    { name: 'Canvas Backpack', image: '/images/acc_4.jpg', description: 'Durable canvas backpack for travel.', category: 'Accessories', price: 59.99, countInStock: 12, rating: 4.5, numReviews: 12, sizes: ['One Size'], colors: ['Grey'], isFeatured: false },
    { name: 'Wool Scarf', image: '/images/acc_5.jpg', description: 'Soft wool scarf in navy.', category: 'Accessories', price: 29.99, countInStock: 30, rating: 4.4, numReviews: 10, sizes: ['One Size'], colors: ['Navy'], isFeatured: false },
    { name: 'Baseball Cap', image: '/images/acc_6.jpg', description: 'Simple black baseball cap.', category: 'Accessories', price: 19.99, countInStock: 40, rating: 4.2, numReviews: 25, sizes: ['One Size'], colors: ['Black'], isFeatured: false },
    { name: 'Beaded Bracelet', image: '/images/acc_7.jpg', description: 'Handcrafted beaded bracelet.', category: 'Accessories', price: 14.99, countInStock: 50, rating: 4.3, numReviews: 15, sizes: ['One Size'], colors: ['Multi'], isFeatured: false },
    { name: 'Leather Belt', image: '/images/acc_8.jpg', description: 'Sturdy brown leather belt.', category: 'Accessories', price: 34.99, countInStock: 20, rating: 4.5, numReviews: 11, sizes: ['One Size'], colors: ['Brown'], isFeatured: false },
    { name: 'Tote Bag', image: '/images/acc_9.jpg', description: 'Large canvas tote bag for daily use.', category: 'Accessories', price: 24.99, countInStock: 35, rating: 4.4, numReviews: 9, sizes: ['One Size'], colors: ['Natural'], isFeatured: false },
    { name: 'Fedora Hat', image: '/images/acc_10.jpg', description: 'Stylish grey fedora hat.', category: 'Accessories', price: 39.99, countInStock: 8, rating: 4.6, numReviews: 7, sizes: ['One Size'], colors: ['Grey'], isFeatured: false }
];

const seedNewProducts = async () => {
    try {
        const adminUser = await User.findOne({ isAdmin: true });
        if (!adminUser) {
            console.error('No admin user found!');
            process.exit(1);
        }

        const productsToInsert = newProducts.map(p => ({ ...p, user: adminUser._id }));
        await Product.insertMany(productsToInsert);
        console.log(`${productsToInsert.length} New Products Seeded!`);
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedNewProducts();
