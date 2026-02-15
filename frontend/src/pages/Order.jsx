import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { FaCheckCircle, FaUpload, FaClock, FaTruck, FaTimes, FaCreditCard } from 'react-icons/fa';
import { PaystackButton } from 'react-paystack';

/**
 * Order Details Page Component
 * Handles the display of a single order's status and provides payment interaction.
 * Includes Stripe test payment emulation, Paystack integration, and proof-of-payment upload for bank transfers.
 */
const Order = () => {
    const { id } = useParams(); // Order ID from URL
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // File upload state for Bank Transfer proof
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploadProgress, setUploadProgress] = useState('');
    const { user } = useContext(AuthContext);

    // Initial load: Fetch specific order data
    useEffect(() => {
        if (user) {
            fetchOrder();
        }
    }, [id, user]);

    /**
     * Fetches current order state from the database
     */
    const fetchOrder = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get(`/api/orders/${id}`, config);
            setOrder(data);
            setLoading(false);
        } catch (err) {
            setError(err.response && err.response.data.message ? err.response.data.message : err.message);
            setLoading(false);
        }
    };

    /**
     * Simulates a successful Stripe payment for demo purposes
     */
    const successPaymentHandler = async () => {
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };

            // Mock payment result payload
            const paymentResult = {
                id: 'PAYMENT_ID_STRIPE_' + Math.random().toString(36).substr(2, 9),
                status: 'COMPLETED',
                update_time: String(Date.now()),
                email_address: user.email,
            };

            // Update order status on the backend
            await axios.put(`/api/orders/${id}/pay`, paymentResult, config);
            await fetchOrder(); // Refresh to show "Paid" status
            alert('Payment Successful!');
        } catch (error) {
            console.error('Payment Processing Error:', error);
            alert('Internal Payment Error. Please contact support.');
        }
    };

    /**
     * Handles Paystack payment success callback
     */
    const paystackSuccessHandler = async (reference) => {
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };

            // Payload for backend verification
            const paymentResult = {
                id: reference.reference,
                status: reference.status,
                update_time: String(Date.now()),
                email_address: user.email,
            };

            // Update order status on the backend
            await axios.put(`/api/orders/${id}/pay`, paymentResult, config);
            await fetchOrder();
            alert('Payment Successful via Paystack!');
        } catch (error) {
            console.error('Paystack Verification Error:', error);
            alert('Failed to verify Paystack payment.');
        }
    };

    // Paystack Configuration
    const paystackProps = {
        email: user?.email,
        amount: Math.round(order?.totalPrice * 100), // Amount in smallest unit (kobo/cents)
        publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '', // Loaded from .env
        currency: 'NGN', // Defaulting to NGN for Nigerian context
        text: "Pay with Paystack",
        onSuccess: (reference) => paystackSuccessHandler(reference),
        onClose: () => alert("Transaction was not completed, window closed."),
    };

    /**
     * Local state update for file selection
     */
    const handleFileSelect = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    /**
     * Uploads payment screenshot to the server for manual verification
     */
    const handleFileUpload = async () => {
        if (!selectedFile) {
            alert('Please select a file first');
            return;
        }

        try {
            setUploadProgress('Uploading proof of payment...');
            const formData = new FormData();
            formData.append('screenshot', selectedFile);

            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            // Post to specialized upload endpoint
            await axios.post(`/api/orders/${id}/upload-payment`, formData, config);
            setUploadProgress('Proof submitted successfully!');
            setSelectedFile(null);
            await fetchOrder(); // Refresh to show the uploaded image
        } catch (error) {
            console.error('Upload Error:', error);
            setUploadProgress('Submission failed');
            alert('Failed to upload proof. Ensure the file is an image under 5MB.');
        }
    };

    /**
     * Customer action to confirm they have received their package
     */
    const handleReceiveOrder = async () => {
        if (window.confirm('Have you actually received your package? This will complete the order cycle.')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                await axios.put(`/api/orders/${id}/receive`, {}, config);
                await fetchOrder();
                alert('Thank you for confirming! We hope you love your new fashion items.');
            } catch (err) {
                alert('Confirmation error: ' + (err.response?.data?.message || err.message));
            }
        }
    };

    /**
     * Admin action to mark an order as delivered
     */
    const handleDeliverOrder = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.put(`/api/orders/${id}/deliver`, {}, config);
            await fetchOrder();
            alert('Order marked as delivered!');
        } catch (err) {
            alert('Delivery error: ' + (err.response?.data?.message || err.message));
        }
    };

    // UI: Loading and Error placeholders
    if (loading) return <div className="flex justify-center mt-20"><div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600"></div></div>;
    if (error) return <div className="text-center mt-20"><div className="p-4 bg-red-50 text-red-700 font-bold inline-block rounded border border-red-200">{error}</div></div>;

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:py-16 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b pb-8">
                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 uppercase tracking-widest">Order ID: #{order._id.substring(order._id.length - 12)}</h1>
                        <p className="text-sm text-gray-400 font-bold mt-1">Placed on {order.createdAt.substring(0, 10)}</p>
                    </div>
                </div>

                <div className="mt-12 lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
                    {/* Left Column: Tracking & Details */}
                    <div className="space-y-8">
                        {/* Shipping Status Card */}
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center">
                                <FaTruck className="mr-2 text-indigo-600" /> Shipping Information
                            </h3>
                            <div className="text-sm text-gray-600 font-medium space-y-1">
                                <p><strong>Recipient:</strong> {order.user.name}</p>
                                <p><strong>Email:</strong> {order.user.email}</p>
                                <p><strong>Address:</strong> {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}</p>
                            </div>
                            <div className="mt-6">
                                {order.shippingStatus === 'Received' ? (
                                    <div className="bg-blue-50 text-blue-700 px-4 py-3 rounded-md text-sm font-bold border border-blue-100 flex items-center">
                                        <FaCheckCircle className="mr-2" /> Order Received on {order.receivedAt.substring(0, 10)}
                                    </div>
                                ) : order.shippingStatus === 'Delivered' ? (
                                    <div className="space-y-3">
                                        <div className="bg-green-50 text-green-700 px-4 py-3 rounded-md text-sm font-bold border border-green-100 flex items-center">
                                            <FaCheckCircle className="mr-2" /> Delivered on {order.deliveredAt.substring(0, 10)}
                                        </div>
                                        <p className="text-[10px] text-gray-400 italic font-bold uppercase tracking-widest mt-1">Package at your door? Please confirm receipt below.</p>
                                        {/* Customer confirmation button */}
                                        {!user.isAdmin && (
                                            <button
                                                onClick={handleReceiveOrder}
                                                className="w-full bg-indigo-600 text-white font-bold py-3 rounded-md hover:bg-indigo-700 transition-all uppercase tracking-widest text-[11px] mt-2 shadow-md"
                                            >
                                                Confirm Package Received
                                            </button>
                                        )}
                                    </div>
                                ) : order.shippingStatus === 'Shipped' ? (
                                    <div className="space-y-2">
                                        <div className="bg-indigo-50 text-indigo-700 px-4 py-3 rounded-md text-sm font-bold border border-indigo-100 flex items-center">
                                            <FaTruck className="mr-2" /> Shipped
                                        </div>
                                        <p className="text-sm text-indigo-600 font-bold italic">🚀 Your product will be delivered shortly.</p>
                                    </div>
                                ) : order.shippingStatus === 'Processing' ? (
                                    <div className="space-y-2">
                                        <div className="bg-yellow-50 text-yellow-700 px-4 py-3 rounded-md text-sm font-bold border border-yellow-100 flex items-center">
                                            <FaClock className="mr-2" /> Processing
                                        </div>
                                        <p className="text-sm text-yellow-600 font-bold italic">
                                            {order.estimatedDelivery ? `🏗️ Your product will be delivered ${order.estimatedDelivery}.` : '🏗️ Payment received. We are processing your order and will provide a delivery timeline soon.'}
                                        </p>
                                    </div>
                                ) : (
                                    <div className="bg-gray-50 text-gray-700 px-4 py-3 rounded-md text-sm font-bold border border-gray-100 flex items-center">
                                        <FaClock className="mr-2" /> Awaiting Payment Verification
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Payment Status Card */}
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center">
                                <FaCheckCircle className="mr-2 text-indigo-600" /> Payment Status
                            </h3>
                            <p className="text-sm text-gray-600 font-bold mb-4">
                                <strong>Method:</strong> {order.paymentMethod === 'CashOnDelivery' ? 'Cash on Delivery' : order.paymentMethod === 'BankTransfer' ? 'Bank Transfer' : order.paymentMethod === 'Paystack' ? 'Paystack' : 'Stripe Security'}
                            </p>
                            <div>
                                {order.isPaid ? (
                                    <div className="bg-green-50 text-green-700 px-4 py-3 rounded-md text-sm font-bold border border-green-100 flex items-center">
                                        <FaCheckCircle className="mr-2" /> Paid on {order.paidAt.substring(0, 10)}
                                    </div>
                                ) : (
                                    <div className="bg-red-50 text-red-700 px-4 py-3 rounded-md text-sm font-bold border border-red-100 flex items-center">
                                        <FaClock className="mr-2" /> Payment Pending
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Order Items List */}
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Cart Snapshot</h3>
                            <ul className="divide-y divide-gray-100">
                                {order.orderItems.map((item, index) => (
                                    <li key={index} className="flex py-4">
                                        <img src={item.image} alt={item.name} className="w-16 h-16 rounded border object-cover" />
                                        <div className="ml-4 flex-1">
                                            <div className="flex justify-between font-bold text-sm">
                                                <Link to={`/product/${item.product}`} className="hover:underline text-gray-900">{item.name}</Link>
                                                <span>₦ {(item.price * item.qty).toLocaleString()}</span>
                                            </div>
                                            <p className="text-xs text-gray-400 mt-1">{item.size} | {item.color} | Qty: {item.qty}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Column: Interaction & Summary */}
                    <div className="mt-10 lg:mt-0">
                        <div className="sticky top-10 space-y-8">
                            {/* Summary Card */}
                            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 space-y-4">
                                <h2 className="text-lg font-bold text-gray-900 mb-4">Order Financials</h2>
                                <div className="flex justify-between text-sm border-b pb-4">
                                    <span className="text-gray-500 font-medium">Items</span>
                                    <span className="font-bold text-gray-900">₦ {order.itemsPrice.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm border-b pb-4">
                                    <span className="text-gray-500 font-medium">Shipping</span>
                                    <span className="font-bold text-gray-900">₦ {order.shippingPrice.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm border-b pb-4">
                                    <span className="text-gray-500 font-medium">Tax</span>
                                    <span className="font-bold text-gray-900">₦ {order.taxPrice.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-xl font-bold pt-2 text-indigo-600">
                                    <span>Grand Total</span>
                                    <span>₦ {order.totalPrice.toLocaleString()}</span>
                                </div>

                                {/* Dynamic Action UI based on method/status */}
                                {!order.isPaid && order.paymentMethod === 'BankTransfer' && (
                                    <div className="mt-8 pt-8 border-t border-gray-100">
                                        <div className="bg-blue-50 p-4 rounded-md mb-6">
                                            <h3 className="text-xs font-bold text-blue-800 uppercase tracking-widest mb-3">Shop Credentials</h3>
                                            <div className="text-sm text-blue-700 font-medium space-y-1">
                                                <p><strong>Bank:</strong> {import.meta.env.VITE_BANK_NAME || 'Access Bank'}</p>
                                                <p><strong>Name:</strong> {import.meta.env.VITE_ACCOUNT_NAME || 'Alade Abayomi Oluwasegun'}</p>
                                                <p><strong>Account:</strong> {import.meta.env.VITE_ACCOUNT_NUMBER || '1500810852'}</p>
                                            </div>
                                        </div>

                                        {order.paymentRejected && !order.paymentScreenshot && (
                                            <div className="bg-red-50 p-4 rounded-md mb-6 border border-red-100">
                                                <h3 className="text-xs font-bold text-red-800 uppercase tracking-widest mb-2 flex items-center">
                                                    <FaTimes className="mr-1" /> Payment Declined
                                                </h3>
                                                <p className="text-sm text-red-700 font-medium">
                                                    <strong>Reason:</strong> {order.paymentRejectionReason}
                                                </p>
                                                <p className="text-[10px] text-red-600 mt-2 italic">Please upload a valid receipt below to re-submit.</p>
                                            </div>
                                        )}

                                        {order.paymentScreenshot ? (
                                            <div className="space-y-4">
                                                <div className="flex items-center text-green-600 font-bold text-sm bg-green-50 p-3 rounded">
                                                    <FaCheckCircle className="mr-2" /> Proof Uploaded
                                                </div>
                                                <img
                                                    src={`http://localhost:5000/${order.paymentScreenshot.replace(/\\/g, '/')}`}
                                                    alt="Payment Screenshot"
                                                    className="w-full rounded-md border shadow-inner max-h-60 object-contain bg-gray-100"
                                                />
                                                <p className="text-xs text-center text-gray-400 italic">Our team will verify this within 24 hours.</p>
                                                <Link to="/" className="w-full block text-center bg-black text-white font-bold py-3 rounded-md hover:bg-gray-800 transition-colors uppercase tracking-widest text-xs">Explore more Collections</Link>
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">
                                                    {order.paymentRejected ? 'Re-upload Receipt' : 'Upload Receipt'}
                                                </label>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleFileSelect}
                                                    className="w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                                                />
                                                <button
                                                    onClick={handleFileUpload}
                                                    disabled={!selectedFile}
                                                    className="w-full bg-black text-white font-bold py-4 rounded-md hover:bg-gray-800 disabled:bg-gray-200 transition-all uppercase tracking-widest text-sm flex justify-center items-center"
                                                >
                                                    <FaUpload className="mr-2" /> {uploadProgress ? uploadProgress : (order.paymentRejected ? 'Re-submit Proof' : 'Submit Payment Proof')}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {!order.isPaid && order.paymentMethod === 'CashOnDelivery' && (
                                    <div className="mt-8 bg-yellow-50 p-4 rounded-md border border-yellow-100">
                                        <p className="text-sm font-bold text-yellow-800 flex items-center">
                                            <FaClock className="mr-2" /> Prepare ₦ {order.totalPrice.toLocaleString()} in cash for the courier.
                                        </p>
                                    </div>
                                )}

                                {!order.isPaid && order.paymentMethod === 'Stripe' && (
                                    <div className="mt-8">
                                        <button
                                            type="button"
                                            onClick={successPaymentHandler}
                                            className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-4 px-4 text-sm font-bold text-white uppercase tracking-widest hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
                                        >
                                            Secure Checkout with Stripe
                                        </button>
                                    </div>
                                )}

                                {!order.isPaid && order.paymentMethod === 'Paystack' && (
                                    <div className="mt-8">
                                        <PaystackButton
                                            {...paystackProps}
                                            className="w-full bg-green-600 border border-transparent rounded-md shadow-sm py-4 px-4 text-sm font-bold text-white uppercase tracking-widest hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all flex justify-center items-center"
                                        />
                                        <div className="mt-4 flex items-center justify-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                                            <FaCreditCard className="mr-2" /> Secured by Paystack
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Order;
