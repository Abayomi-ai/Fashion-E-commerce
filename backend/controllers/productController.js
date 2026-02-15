const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

/**
 * @desc    Fetch all products with pagination, search, and filtering
 * @route   GET /api/products
 * @access  Public
 * @query   keyword: search by name
 * @query   category: filter by category
 * @query   minPrice/maxPrice: price range filter
 * @query   sort: sort by price or date
 */
const getProducts = asyncHandler(async (req, res) => {
    const pageSize = 10; // Number of products per page
    const page = Number(req.query.pageNumber) || 1; // Current page number

    // Search keyword handling (case-insensitive regex)
    const keyword = req.query.keyword
        ? {
            name: {
                $regex: req.query.keyword,
                $options: 'i',
            },
        }
        : {};

    // Category filtering
    const category = req.query.category ? { category: req.query.category } : {};

    // Price range filtering logic
    let priceFilter = {};
    if (req.query.minPrice || req.query.maxPrice) {
        priceFilter.price = {};
        if (req.query.minPrice) priceFilter.price.$gte = Number(req.query.minPrice);
        if (req.query.maxPrice) priceFilter.price.$lte = Number(req.query.maxPrice);
    }

    // Sorting logic (lowest price, highest price, or newest)
    let sort = {};
    if (req.query.sort) {
        if (req.query.sort === 'lowest') sort = { price: 1 };
        else if (req.query.sort === 'highest') sort = { price: -1 };
        else if (req.query.sort === 'newest') sort = { createdAt: -1 };
    } else {
        sort = { createdAt: -1 }; // Default sorting: Newest first
    }

    // Count total products matching the criteria for pagination
    const count = await Product.countDocuments({ ...keyword, ...category, ...priceFilter });

    // Fetch paginated and filtered products
    const products = await Product.find({ ...keyword, ...category, ...priceFilter })
        .sort(sort)
        .limit(pageSize)
        .skip(pageSize * (page - 1));

    res.json({ products, page, pages: Math.ceil(count / pageSize) });
});

/**
 * @desc    Fetch a single product by ID
 * @route   GET /api/products/:id
 * @access  Public
 */
const getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        res.json(product);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

/**
 * @desc    Delete a product (Admin only)
 * @route   DELETE /api/products/:id
 * @access  Private/Admin
 */
const deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        await product.deleteOne(); // Remove product from database
        res.json({ message: 'Product removed' });
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

/**
 * @desc    Create a sample product (Admin only)
 * @route   POST /api/products
 * @access  Private/Admin
 * @note    Usually followed by an update to provide actual data
 */
const createProduct = asyncHandler(async (req, res) => {
    const product = new Product({
        name: 'Sample name',
        price: 0,
        user: req.user._id, // Assign to the logged-in admin
        image: '/images/sample.jpg',
        category: 'Men',
        countInStock: 0,
        numReviews: 0,
        description: 'Sample description',
        sizes: ['M'],
        colors: ['Black'],
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
});

/**
 * @desc    Update a specific product's details (Admin only)
 * @route   PUT /api/products/:id
 * @access  Private/Admin
 */
const updateProduct = asyncHandler(async (req, res) => {
    const {
        name,
        price,
        description,
        image,
        category,
        countInStock,
        sizes,
        colors,
    } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
        // Update product fields with data from request body
        product.name = name;
        product.price = price;
        product.description = description;
        product.image = image;
        product.category = category;
        product.countInStock = countInStock;
        product.sizes = sizes;
        product.colors = colors;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

module.exports = {
    getProducts,
    getProductById,
    deleteProduct,
    createProduct,
    updateProduct,
};
