const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

const products = [
    // Men (10)
    { name: 'Formal Midnight Suit', category: 'Men', price: 299.99, description: 'Premium tailored wool suit for formal excellence.', countInStock: 5, rating: 4.9, numReviews: 24, colors: ['Midnight Blue'], sizes: ['M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Urban Denim Jacket', category: 'Men', price: 89.99, description: 'Rugged denim jacket with a modern wash.', countInStock: 12, rating: 4.7, numReviews: 18, colors: ['Blue'], sizes: ['S', 'M', 'L'], image: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Classic Leather Moto', category: 'Men', price: 159.99, description: 'Handcrafted genuine leather biker jacket.', countInStock: 7, rating: 4.8, numReviews: 32, colors: ['Black'], sizes: ['M', 'L'], image: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Safari Cotton Chinos', category: 'Men', price: 54.99, description: 'Breathable cotton chinos for your daily adventures.', countInStock: 20, rating: 4.5, numReviews: 15, colors: ['Tan'], sizes: ['30', '32', '34'], image: 'https://images.unsplash.com/photo-1488161628813-244aa2f87735?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Vintage Street Hoodie', category: 'Men', price: 64.99, description: 'Oversized fleece hoodie with vintage aesthetics.', countInStock: 15, rating: 4.6, numReviews: 40, colors: ['Ash Grey'], sizes: ['M', 'L', 'XL'], image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Minimalist Graphic Tee', category: 'Men', price: 24.99, description: 'High-thread count tee with signature print.', countInStock: 50, rating: 4.4, numReviews: 53, colors: ['White'], sizes: ['S', 'M', 'L'], image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Alpine Turtle Neck', category: 'Men', price: 79.99, description: 'Warm wool blend turtleneck for winter sophistication.', countInStock: 10, rating: 4.7, numReviews: 12, colors: ['Burgundy'], sizes: ['M', 'L'], image: 'https://images.unsplash.com/photo-1520975954732-35dd2229969e?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Riviera Linen Shirt', category: 'Men', price: 49.99, description: 'Lightweight linen shirt perfect for summer evenings.', countInStock: 25, rating: 4.7, numReviews: 21, colors: ['Light Blue'], sizes: ['S', 'M', 'L'], image: 'https://images.unsplash.com/photo-1550246140-5119ae4790b8?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Highlands Wool Overcoat', category: 'Men', price: 219.99, description: 'Classic long wool overcoat for extreme conditions.', countInStock: 4, rating: 4.9, numReviews: 9, colors: ['Camel'], sizes: ['L', 'XL'], image: 'https://images.unsplash.com/photo-1467600695333-6b3189855bf1?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Classic Polo Elite', category: 'Men', price: 39.99, description: 'Precision-fit polo for the modern gentleman.', countInStock: 30, rating: 4.3, numReviews: 18, colors: ['Forest Green'], sizes: ['S', 'M', 'L'], image: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=1200&q=80' },

    // Women (10)
    { name: 'Silk Serenity Gown', category: 'Women', price: 349.99, description: 'Ethereal silk gown for red-carpet moments.', countInStock: 3, rating: 5.0, numReviews: 12, colors: ['Champagne'], sizes: ['XS', 'S', 'M'], image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Vogue City Blazer', category: 'Women', price: 129.99, description: 'Sharp-shouldered blazer for the corporate chic.', countInStock: 10, rating: 4.8, numReviews: 22, colors: ['Deep Black'], sizes: ['S', 'M', 'L'], image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Bohemian Summer Dress', category: 'Women', price: 74.99, description: 'Flowy floral dress for sun-kissed afternoons.', countInStock: 15, rating: 4.6, numReviews: 35, colors: ['Floral'], sizes: ['S', 'M', 'L'], image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Urban Concrete Set', category: 'Women', price: 110.00, description: 'Modern two-piece urban knit set.', countInStock: 8, rating: 4.7, numReviews: 14, colors: ['Grey'], sizes: ['S', 'M'], image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Starlight Satin Top', category: 'Women', price: 59.99, description: 'Shimmering satin top that catches every light.', countInStock: 18, rating: 4.5, numReviews: 19, colors: ['Silver'], sizes: ['S', 'M', 'L'], image: 'https://images.unsplash.com/photo-1539109132381-31a15b2241a4?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Essential Knit Cardigan', category: 'Women', price: 69.99, description: 'Universally flattering soft-touch cardigan.', countInStock: 22, rating: 4.4, numReviews: 28, colors: ['Cream'], sizes: ['One Size'], image: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1200&q=80' },
    { name: 'High-Rise Sculpt Jeans', category: 'Women', price: 94.99, description: 'Premium stretch denim designed to sculpt.', countInStock: 14, rating: 4.8, numReviews: 45, colors: ['Indigo'], sizes: ['24', '26', '28'], image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c33?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Azure Maxi Skirt', category: 'Women', price: 84.99, description: 'Dreamy azure skirt for island escapes.', countInStock: 10, rating: 4.9, numReviews: 17, colors: ['Azure'], sizes: ['S', 'M'], image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Luxe Velvet Wrap', category: 'Women', price: 145.00, description: 'Velvet wrap dress with intricate detail.', countInStock: 6, rating: 4.7, numReviews: 11, colors: ['Emerald'], sizes: ['M', 'L'], image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Pastel Whisper Blouse', category: 'Women', price: 54.99, description: 'Sheer pastel blouse for effortless layering.', countInStock: 13, rating: 4.3, numReviews: 8, colors: ['Lavender'], sizes: ['S', 'M'], image: 'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?auto=format&fit=crop&w=1200&q=80' },

    // Accessories (10)
    { name: 'Sapphire Movement Watch', category: 'Accessories', price: 189.99, description: 'Swiss-movement watch with sapphire glass.', countInStock: 10, rating: 4.9, numReviews: 32, colors: ['Silver/Blue'], sizes: ['One Size'], image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Classic Gold Aviators', category: 'Accessories', price: 119.99, description: 'UV400 protection with premium gold frame.', countInStock: 25, rating: 4.8, numReviews: 54, colors: ['Gold'], sizes: ['One Size'], image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Heritage Leather Wallet', category: 'Accessories', price: 64.99, description: 'Full-grain leather with RFID protection.', countInStock: 40, rating: 4.7, numReviews: 29, colors: ['Cognac'], sizes: ['One Size'], image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Vanguard Canvas Bag', category: 'Accessories', price: 79.99, description: 'Weatherproof canvas for the urban commute.', countInStock: 15, rating: 4.6, numReviews: 14, colors: ['Slate'], sizes: ['One Size'], image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Elegance Pearl Necklace', category: 'Accessories', price: 45.00, description: 'Hand-selected freshwater pearls on silk.', countInStock: 20, rating: 4.5, numReviews: 10, colors: ['Pearl'], sizes: ['One Size'], image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Midnight Shades', category: 'Accessories', price: 89.99, description: 'Matte black frames for silent confidence.', countInStock: 30, rating: 4.7, numReviews: 22, colors: ['Black'], sizes: ['One Size'], image: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Artisan Suede Handbag', category: 'Accessories', price: 155.00, description: 'Buttery soft suede with brass hardware.', countInStock: 6, rating: 4.9, numReviews: 16, colors: ['Emerald'], sizes: ['One Size'], image: 'https://images.unsplash.com/photo-1611085583191-a3b13634020a?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Signature Scent No. 5', category: 'Accessories', price: 85.00, description: 'Mysterious notes of sandalwood and citrus.', countInStock: 50, rating: 4.8, numReviews: 67, colors: ['Glass'], sizes: ['50ml'], image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Cable Knit Wool Scarf', category: 'Accessories', price: 45.00, description: 'Heavyweight wool for ultimate warmth.', countInStock: 25, rating: 4.6, numReviews: 12, colors: ['Navy'], sizes: ['One Size'], image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Masterpiece Cognac Belt', category: 'Accessories', price: 54.99, description: 'Precision-stitched calf leather belt.', countInStock: 35, rating: 4.4, numReviews: 9, colors: ['Cognac'], sizes: ['One Size'], image: 'https://images.unsplash.com/photo-1535633302704-c02f4f7d022b?auto=format&fit=crop&w=1200&q=80' },

    // Shoes (10)
    { name: 'Swift Runner Elite', category: 'Shoes', price: 129.99, description: 'Ultra-light responsive foam for marathon performance.', countInStock: 20, rating: 4.9, numReviews: 89, colors: ['Volt Red'], sizes: ['8', '9', '10', '11'], image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Craftsman Penny Loafers', category: 'Shoes', price: 149.99, description: 'Italian leather loafers for timeless style.', countInStock: 10, rating: 4.8, numReviews: 31, colors: ['Walnut'], sizes: ['9', '10', '11'], image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80' },
    { name: 'IronClad Work Boots', category: 'Shoes', price: 179.99, description: 'Steel-toe reinforced leather boots for heavy duty.', countInStock: 15, rating: 4.7, numReviews: 44, colors: ['Black'], sizes: ['8', '9', '10', '11', '12'], image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Cloud Step Sneakers', category: 'Shoes', price: 89.99, description: 'Walking on clouds aesthetic with high-flex sole.', countInStock: 30, rating: 4.6, numReviews: 56, colors: ['Pastel Blue'], sizes: ['7', '8', '9'], image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Skater Classic Low', category: 'Shoes', price: 64.99, description: 'Reinforced canvas soles for high-impact skating.', countInStock: 25, rating: 4.5, numReviews: 102, colors: ['Checkered'], sizes: ['8', '9', '10'], image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Gravity Zero Runners', category: 'Shoes', price: 139.99, description: 'Hyper-breathable mesh for extreme comfort.', countInStock: 12, rating: 4.8, numReviews: 27, colors: ['Neon Green'], sizes: ['9', '10', '11'], image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Midnight Stiletto', category: 'Shoes', price: 159.00, description: 'Hand-sculpted heels for the evening allure.', countInStock: 5, rating: 5.0, numReviews: 8, colors: ['Black Velvet'], sizes: ['6', '7', '8'], image: 'https://images.unsplash.com/photo-1605812383196-05697b50bad8?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Regal Gala Pumps', category: 'Shoes', price: 115.00, description: 'Polished patent leather for formal events.', countInStock: 14, rating: 4.7, numReviews: 12, colors: ['Deep Red'], sizes: ['7', '8', '9'], image: 'https://images.unsplash.com/photo-1515347644552-78dc979c4771?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Alternative High-Tops', category: 'Shoes', price: 74.99, description: 'Classic silhouette with alternative hardware.', countInStock: 22, rating: 4.6, numReviews: 63, colors: ['White'], sizes: ['8', '9', '10'], image: 'https://images.unsplash.com/photo-1518002171953-a080ee81be44?auto=format&fit=crop&w=1200&q=80' },
    { name: 'Summit Trekking Boots', category: 'Shoes', price: 199.99, description: 'Waterproof Gore-Tex lining for major trails.', countInStock: 8, rating: 4.9, numReviews: 15, colors: ['Brown'], sizes: ['9', '10', '11', '12'], image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=1200&q=80' }
];

const finalSeed = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const admin = await User.findOne({ isAdmin: true });
        if (!admin) {
            console.error('No admin found!');
            process.exit(1);
        }

        await Product.deleteMany({});
        console.log('Cleared existing products...');

        const seededProducts = products.map(p => ({ ...p, user: admin._id }));
        await Product.insertMany(seededProducts);

        console.log(`Successfully seeded ${seededProducts.length} premium products!`);
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

finalSeed();
