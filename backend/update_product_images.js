const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const updateImages = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected to update images...');

        const products = await Product.find({});

        const imageMapping = {
            'Classic White T-Shirt': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop',
            'Blue Denim Jeans': 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=2052&auto=format&fit=crop',
            'Running Shoes': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop',
            'Summer Floral Dress': 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1976&auto=format&fit=crop',
            'Casual Hoodie': 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1974&auto=format&fit=crop',

            // Men's Collection
            'Classic Leather Jacket': 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=2070&auto=format&fit=crop',
            'Olive Chinos': 'https://images.unsplash.com/photo-1473966968600-fa804b86827b?q=80&w=1974&auto=format&fit=crop',
            'White Dress Shirt': 'https://images.unsplash.com/photo-1598033129183-c4f50c717678?q=80&w=2072&auto=format&fit=crop',
            'Charcoal Wool Coat': 'https://images.unsplash.com/photo-1544022613-e87dc75a784a?q=80&w=1974&auto=format&fit=crop',
            'Navy Polo Shirt': 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?q=80&w=2071&auto=format&fit=crop',
            'Slim Fit Blazer': 'https://images.unsplash.com/photo-1507679799987-c7377ec486b8?q=80&w=2071&auto=format&fit=crop',
            'Graphic Tee': 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2070&auto=format&fit=crop',
            'Cargo Shorts': 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=2070&auto=format&fit=crop',
            'Denim Jacket': 'https://images.unsplash.com/photo-1576905341939-402d20cfaa17?q=80&w=2070&auto=format&fit=crop',
            'V-neck Sweater': 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=2070&auto=format&fit=crop',

            // Women's Collection
            'Silk Blouse': 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=1974&auto=format&fit=crop',
            'High-waisted Skirt': 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=1964&auto=format&fit=crop',
            'Wrap Dress': 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=2092&auto=format&fit=crop',
            'Cashmere Cardigan': 'https://images.unsplash.com/photo-1556905055-8f358a7a4bb4?q=80&w=2070&auto=format&fit=crop',
            'Oversized Blazer': 'https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=1978&auto=format&fit=crop',
            'Printed Trousers': 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1974&auto=format&fit=crop',
            'Knit Top': 'https://images.unsplash.com/photo-1624273523407-1c9bb1e83af8?q=80&w=1974&auto=format&fit=crop',
            'Trench Coat': 'https://images.unsplash.com/photo-1591047139829-d91aec96bcba?q=80&w=1974&auto=format&fit=crop',
            'Maxi Skirt': 'https://images.unsplash.com/photo-1503342392335-ac8121bdb83e?q=80&w=1974&auto=format&fit=crop',
            'Cocktail Dress': 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1916&auto=format&fit=crop',

            // Accessories
            'Minimalist Watch': 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1999&auto=format&fit=crop',
            'Leather Wallet': 'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1974&auto=format&fit=crop',
            'Sunglasses': 'https://images.unsplash.com/photo-1511499767390-91f1976.png?q=80&w=2080&auto=format&fit=crop',
            'Canvas Backpack': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1974&auto=format&fit=crop',
            'Wool Scarf': 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=1974&auto=format&fit=crop',
            'Baseball Cap': 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=2070&auto=format&fit=crop',
            'Beaded Bracelet': 'https://images.unsplash.com/photo-1635767798638-3e2827e8424b?q=80&w=2084&auto=format&fit=crop',
            'Leather Belt': 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=2070&auto=format&fit=crop',
            'Tote Bag': 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1974&auto=format&fit=crop',
            'Fedora Hat': 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?q=80&w=1974&auto=format&fit=crop',
        };

        for (const product of products) {
            if (imageMapping[product.name]) {
                product.image = imageMapping[product.name];
                await product.save();
                console.log(`Updated image for: ${product.name}`);
            } else {
                // Default logic for any products not catch-all
                if (product.category === 'Men') {
                    product.image = 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?q=80&w=2070&auto=format&fit=crop';
                } else if (product.category === 'Women') {
                    product.image = 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop';
                } else if (product.category === 'Accessories') {
                    product.image = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2099&auto=format&fit=crop';
                } else if (product.category === 'Shoes') {
                    product.image = 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=2071&auto=format&fit=crop';
                }
                await product.save();
                console.log(`Updated generic image for: ${product.name}`);
            }
        }

        console.log('All product images updated successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

updateImages();
