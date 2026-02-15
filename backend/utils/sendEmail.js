const nodemailer = require('nodemailer');

/**
 * Email Utility Service
 * Configured using Nodemailer to handle various business notifications
 */

// Create email transporter instance using environment credentials
const createTransporter = () => {
    return nodemailer.createTransport({
        service: process.env.EMAIL_SERVICE || 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD
        }
    });
};

/**
 * Sends notification when an order is being processed (Payment verified)
 */
const sendOrderProcessingEmail = async (userEmail, userName, orderId, estimatedDelivery) => {
    try {
        const transporter = createTransporter();
        const deliveryMessage = estimatedDelivery || 'in the next 2 days';

        const mailOptions = {
            from: process.env.EMAIL_USER || 'noreply@abdido.com',
            to: userEmail,
            subject: '🏗️ We are processing your order! - Abdido',
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                        .header { background-color: #000; color: #fff; padding: 20px; text-align: center; }
                        .content { padding: 20px; background-color: #f9f9f9; }
                        .button { display: inline-block; padding: 12px 24px; background-color: #000; color: #fff; text-decoration: none; border-radius: 5px; margin-top: 20px; }
                        .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h1>Abdido</h1>
                        </div>
                        <div class="content">
                            <h2>Hi ${userName},</h2>
                            <p>Good news! Your payment has been verified and we are now processing your order.</p>
                            <p><strong>Your product will be delivered ${deliveryMessage}.</strong></p>
                            
                            <p><strong>Order ID:</strong> ${orderId}</p>
                            
                            <a href="http://localhost:5173/order/${orderId}" class="button">View Order Tracking</a>
                        </div>
                        <div class="footer">
                            <p>&copy; 2026 Abdido. All rights reserved.</p>
                        </div>
                    </div>
                </body>
                </html>
            `
        };

        const info = await transporter.sendMail(mailOptions);
        return { success: true };
    } catch (error) {
        console.error('Error sending processing email:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Sends a notification when an order is shipped
 * @param {string} userEmail - recipient email
 * @param {string} userName - recipient name
 * @param {string} orderId - order identifier
 */
const sendOrderShippedEmail = async (userEmail, userName, orderId) => {
    try {
        const transporter = createTransporter();

        const mailOptions = {
            from: process.env.EMAIL_USER || 'noreply@abdido.com',
            to: userEmail,
            subject: '🚚 Your Order is On Its Way! - Abdido',
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                        .container {  max-width: 600px; margin: 0 auto; padding: 20px; }
                        .header { background-color: #000; color: #fff; padding: 20px; text-align: center; }
                        .content { padding: 20px; background-color: #f9f9f9; }
                        .button { display: inline-block; padding: 12px 24px; background-color: #000; color: #fff; text-decoration: none; border-radius: 5px; margin-top: 20px; }
                        .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h1>Abdido</h1>
                        </div>
                        <div class="content">
                            <h2>Hi ${userName},</h2>
                            <p>Your order is now on its way! 🚀</p>
                            <p><strong>Your product will be delivered shortly.</strong></p>
                            
                            <p><strong>Order ID:</strong> ${orderId}</p>
                            
                            <p>Keep your phone reachable, our delivery partner will be in contact soon.</p>
                            
                            <a href="http://localhost:5173/order/${orderId}" class="button">View Order Details</a>
                        </div>
                        <div class="footer">
                            <p>&copy; 2026 Abdido. All rights reserved.</p>
                            <p>If you have any questions, please don't hesitate to contact us.</p>
                        </div>
                    </div>
                </body>
                </html>
            `
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: ' + info.response);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('Error sending email:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Sends a secure password reset link to the user
 */
const sendResetPasswordEmail = async (userEmail, userName, resetUrl) => {
    try {
        const transporter = createTransporter();

        const mailOptions = {
            from: process.env.EMAIL_USER || 'noreply@abdido.com',
            to: userEmail,
            subject: '🔐 Reset Your Password - Abdido',
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                        .header { background-color: #000; color: #fff; padding: 20px; text-align: center; }
                        .content { padding: 20px; background-color: #f9f9f9; }
                        .button { display: inline-block; padding: 12px 24px; background-color: #000; color: #fff; text-decoration: none; border-radius: 5px; margin-top: 20px; }
                        .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h1>Abdido</h1>
                        </div>
                        <div class="content">
                            <h2>Hi ${userName},</h2>
                            <p>You or someone else has requested a password reset for your Abdido account.</p>
                            <p>Please click the button below to reset your password. This link will expire in 10 minutes.</p>
                            
                            <a href="${resetUrl}" class="button">Reset Password</a>
                            
                            <p>If you did not request this, please ignore this email and your password will remain unchanged.</p>
                        </div>
                        <div class="footer">
                            <p>&copy; 2026 Abdido. All rights reserved.</p>
                        </div>
                    </div>
                </body>
                </html>
            `
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Reset Email sent: ' + info.response);
        return { success: true };
    } catch (error) {
        console.error('Error sending reset email:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Sends notification confirming that an admin has verified a manual payment proof
 */
const sendPaymentVerifiedEmail = async (userEmail, userName, orderId) => {
    try {
        const transporter = createTransporter();

        const mailOptions = {
            from: process.env.EMAIL_USER || 'noreply@abdido.com',
            to: userEmail,
            subject: '✅ Payment Verified! - Abdido',
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                        .header { background-color: #000; color: #fff; padding: 20px; text-align: center; }
                        .content { padding: 20px; background-color: #f9f9f9; }
                        .button { display: inline-block; padding: 12px 24px; background-color: #000; color: #fff; text-decoration: none; border-radius: 5px; margin-top: 20px; }
                        .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h1>Abdido</h1>
                        </div>
                        <div class="content">
                            <h2>Hi ${userName},</h2>
                            <p>Your payment for order <strong>${orderId}</strong> has been verified! 🎉</p>
                            <p>We are now processing your order and will ship it shortly.</p>
                            
                            <a href="http://localhost:5173/order/${orderId}" class="button">View Order Status</a>
                        </div>
                        <div class="footer">
                            <p>&copy; 2026 Abdido. All rights reserved.</p>
                        </div>
                    </div>
                </body>
                </html>
            `
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Payment Verified Email sent: ' + info.response);
        return { success: true };
    } catch (error) {
        console.error('Error sending verified email:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Sends notification when an admin rejects a manual payment proof
 */
const sendPaymentRejectedEmail = async (userEmail, userName, orderId, reason) => {
    try {
        const transporter = createTransporter();

        const mailOptions = {
            from: process.env.EMAIL_USER || 'noreply@abdido.com',
            to: userEmail,
            subject: '⚠️ Payment Proof Rejected - Abdido',
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                        .header { background-color: #000; color: #fff; padding: 20px; text-align: center; }
                        .content { padding: 20px; background-color: #f9f9f9; }
                        .button { display: inline-block; padding: 12px 24px; background-color: #000; color: #fff; text-decoration: none; border-radius: 5px; margin-top: 20px; }
                        .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h1>Abdido</h1>
                        </div>
                        <div class="content">
                            <h2>Hi ${userName},</h2>
                            <p>We're writing to inform you that your payment proof for order <strong>${orderId}</strong> could not be verified.</p>
                            
                            <p><strong>Reason for rejection:</strong> ${reason}</p>
                            
                            <p>Please log in to your account and re-upload a valid proof of payment to proceed with your order.</p>
                            
                            <a href="http://localhost:5173/order/${orderId}" class="button">Re-upload Proof</a>
                        </div>
                        <div class="footer">
                            <p>&copy; 2026 Abdido. All rights reserved.</p>
                        </div>
                    </div>
                </body>
                </html>
            `
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Payment Rejected Email sent: ' + info.response);
        return { success: true };
    } catch (error) {
        console.error('Error sending rejected email:', error);
        return { success: false, error: error.message };
    }
};

module.exports = {
    sendPaymentVerifiedEmail,
    sendPaymentRejectedEmail,
    sendOrderProcessingEmail,
    sendOrderShippedEmail,
    sendResetPasswordEmail
};
