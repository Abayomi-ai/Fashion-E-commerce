const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Schema definition for Users
const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true, // Email must be unique in the database
    },
    password: {
        type: String,
        required: true,
    },
    // Flag to identify administrators
    isAdmin: {
        type: Boolean,
        required: true,
        default: false,
    },
    // Temporary token and expiration for password recovery
    resetPasswordToken: String,
    resetPasswordExpires: Date,
}, {
    timestamps: true,
});

/**
 * Method to check if an entered password matches the hashed password in DB
 * @param {string} enteredPassword - Plane text password from user input
 * @returns {Promise<boolean>} - True if passwords match
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

/**
 * Middleware (Pre-save hook) to hash password before saving user document
 */
userSchema.pre('save', async function () {
    // Only hash the password if it has been modified (or is new)
    if (!this.isModified('password')) {
        return;
    }

    const salt = await bcrypt.genSalt(10); // Generate salt
    this.password = await bcrypt.hash(this.password, salt); // Hash and replace plain text
});

const User = mongoose.model('User', userSchema);

module.exports = User;
