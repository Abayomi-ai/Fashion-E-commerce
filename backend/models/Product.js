const mongoose = require('mongoose');

// Schema definition for Products
const productSchema = mongoose.Schema({
    // Reference to the User (Admin) who created the product
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    name: {
        type: String,
        required: true,
    },
    // URL or path to the product image
    image: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    // Product category (constrained by enum)
    category: {
        type: String,
        required: true,
        enum: ['Men', 'Women', 'Shoes', 'Accessories'],
    },
    // Available sizes (e.g., ['S', 'M', 'L'] or ['10', '12'])
    sizes: [{
        type: String,
    }],
    // Available colors
    colors: [{
        type: String,
    }],
    price: {
        type: Number,
        required: true,
        default: 0,
    },
    // Number of items available in the warehouse
    countInStock: {
        type: Number,
        required: true,
        default: 0,
    },
    // Average rating calculated from reviews
    rating: {
        type: Number,
        required: true,
        default: 0,
    },
    // Total number of customer reviews
    numReviews: {
        type: Number,
        required: true,
        default: 0,
    },
    // Flag to highlight product on the homepage
    isFeatured: {
        type: Boolean,
        default: false,
    },
}, {
    // Automatically manage createdAt and updatedAt fields
    timestamps: true,
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
