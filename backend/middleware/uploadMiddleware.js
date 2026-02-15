const multer = require('multer');
const path = require('path');
const fs = require('fs');

/**
 * Upload Middleware Configuration
 * Sets up storage and filtering for payment proof screenshots
 */

// Define and ensure existence of the uploads directory
const uploadDir = './uploads/payment-screenshots';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure disk storage strategy (destination and filename)
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir); // Save to the screenshots directory
    },
    filename: function (req, file, cb) {
        // Generate a unique filename: payment-TIMESTAMP-RANDOM.EXT
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'payment-' + uniqueSuffix + path.extname(file.originalname));
    }
});

/**
 * File Filter: Only allow common image formats
 */
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        console.error('File upload rejected. Mimetype:', file.mimetype, 'Extension:', path.extname(file.originalname));
        cb(new Error('Only image files are allowed (jpeg, jpg, png, gif)'));
    }
};

// Initialize Multer instance with constraints (5MB size limit)
const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
    fileFilter: fileFilter
});

module.exports = upload;
