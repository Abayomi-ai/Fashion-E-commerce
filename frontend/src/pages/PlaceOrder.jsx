import React, { useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';

/**
 * PlaceOrder Page Component
 * The final review step of the checkout process.
 * Displays shipping info, payment method, and item summary before final submission.
 */
const PlaceOrder = () => {
    const { cartItems, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    // Retrieve checkout data from localStorage
    const shippingAddress = JSON.parse(localStorage.getItem('shippingAddress'));
    const paymentMethod = localStorage.getItem('paymentMethod');

    /**
     * Helper to format numbers to 2 decimal places
     */
    const addDecimals = (num) => {
        return (Math.round(num * 100) / 100).toFixed(2);
    };

    // Calculate Financial Breakdown
    const itemsPrice = addDecimals(cartItems.reduce((acc, item) => acc + item.price * item.qty, 0));
    const shippingPrice = addDecimals(itemsPrice > 100 ? 0 : 10); // Free shipping over $100
    const taxPrice = addDecimals(Number((0.15 * itemsPrice).toFixed(2))); // 15% Tax rate
    const totalPrice = (Number(itemsPrice) + Number(shippingPrice) + Number(taxPrice)).toFixed(2);

    // Guard: Ensure user hasn't skipped previous steps
    useEffect(() => {
        if (!shippingAddress) {
            navigate('/shipping');
        } else if (!paymentMethod) {
            navigate('/payment');
        }
    }, [navigate, shippingAddress, paymentMethod]);

    /**
     * Handles final order submission to the backend
     */
    const placeOrderHandler = async () => {
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`, // Token required for authenticated order
                },
            };

            // Post order data to the server
            const { data } = await axios.post(
                '/api/orders',
                {
                    orderItems: cartItems,
                    shippingAddress,
                    paymentMethod,
                    itemsPrice,
                    shippingPrice,
                    taxPrice,
                    totalPrice,
                },
                config
            );

            // Successfully created: Empty the cart and redirect to the specific Order page
            await clearCart();
            navigate(`/order/${data._id}`);

        } catch (error) {
            console.error('Order Submission Error:', error);
            alert('Something went wrong while placing your order. Please try again.');
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                {/* Progress Steps (Consistent UI) */}
                <div className="flex justify-between items-center mb-12 max-w-md mx-auto">
                    <div className="text-xs font-bold text-gray-400">1. Shipping</div>
                    <div className="text-xs font-bold text-gray-400">2. Payment</div>
                    <div className="text-xs font-bold text-gray-900 border-b-2 border-black pb-1">3. Review</div>
                </div>

                <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
                    {/* Left Column: Details Review */}
                    <div>
                        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 border-b pb-4">Review Your Order</h2>
                        <div className="mt-6 space-y-10">
                            {/* Shipping Info Card */}
                            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-3">Shipping To</h3>
                                <p className="text-sm text-gray-600 leading-relaxed font-medium">
                                    {shippingAddress?.address}<br />
                                    {shippingAddress?.city}, {shippingAddress?.postalCode}<br />
                                    {shippingAddress?.country}
                                </p>
                            </div>

                            {/* Payment Info Card */}
                            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-3">Payment Method</h3>
                                <p className="text-sm text-gray-600 font-medium">
                                    {paymentMethod === 'CashOnDelivery' ? 'Cash on Delivery' : paymentMethod === 'BankTransfer' ? 'Bank Transfer' : 'Secure Card (Stripe)'}
                                </p>
                            </div>

                            {/* Cart Items Summary */}
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Order Items</h3>
                                <ul className="bg-white rounded-lg shadow-sm border border-gray-100 divide-y divide-gray-200">
                                    {cartItems.map((item, index) => (
                                        <li key={index} className="flex py-4 px-6">
                                            <div className="flex-shrink-0">
                                                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-md object-cover border" />
                                            </div>
                                            <div className="ml-4 flex-1 flex flex-col justify-center">
                                                <div className="flex justify-between">
                                                    <h4 className="text-sm font-bold text-gray-900">
                                                        <Link to={`/product/${item.product}`} className="hover:underline">{item.name}</Link>
                                                    </h4>
                                                    <p className="text-sm font-bold text-gray-900">₦{(item.price * item.qty).toFixed(2)}</p>
                                                </div>
                                                <p className="mt-1 text-xs text-gray-500 font-medium">{item.size} | {item.color} | Qty: {item.qty}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Order Summary & Action */}
                    <div className="mt-10 lg:mt-0 xl:pl-12">
                        <div className="sticky top-10">
                            <h2 className="text-lg font-bold text-gray-900 mb-6">Order Total</h2>
                            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 space-y-4">
                                <div className="flex items-center justify-between border-b pb-4">
                                    <dt className="text-sm font-medium text-gray-600">Subtotal</dt>
                                    <dd className="text-sm font-bold text-gray-900">₦{itemsPrice}</dd>
                                </div>
                                <div className="flex items-center justify-between border-b pb-4">
                                    <dt className="text-sm font-medium text-gray-600">Shipping</dt>
                                    <dd className="text-sm font-bold text-gray-900">₦{shippingPrice}</dd>
                                </div>
                                <div className="flex items-center justify-between border-b pb-4">
                                    <dt className="text-sm font-medium text-gray-600">Tax (7.5%)</dt>
                                    <dd className="text-sm font-bold text-gray-900">₦{taxPrice}</dd>
                                </div>
                                <div className="pt-2 flex items-center justify-between">
                                    <dt className="text-xl font-bold text-gray-900">Total</dt>
                                    <dd className="text-xl font-bold text-indigo-600">₦{totalPrice}</dd>
                                </div>

                                <button
                                    type="button"
                                    onClick={placeOrderHandler}
                                    disabled={cartItems.length === 0}
                                    className="mt-6 w-full bg-black border border-transparent rounded-md shadow-sm py-4 px-4 text-base font-bold text-white uppercase tracking-widest hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:bg-gray-400 transition-all"
                                >
                                    Confirm & Pay
                                </button>
                                <p className="text-center text-xs text-gray-400 mt-4 leading-relaxed">
                                    By clicking "Confirm & Pay", you agree to our terms of service and return policy.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaceOrder;
