import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Payment Page Component
 * Step 2 of the checkout process.
 * Allows users to choose their preferred payment method.
 */
const Payment = () => {
    // Default to Stripe
    const [paymentMethod, setPaymentMethod] = useState(localStorage.getItem('paymentMethod') || 'Stripe');
    const navigate = useNavigate();

    /**
     * Handles payment method selection form submission
     */
    const submitHandler = (e) => {
        e.preventDefault();
        // Save preference to localStorage
        localStorage.setItem('paymentMethod', paymentMethod);
        // Advance to final review step
        navigate('/placeorder');
    };

    return (
        <div className="min-h-full flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gray-50">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                {/* Progress steps (Consistent with Shipping page) */}
                <div className="flex justify-between items-center mb-8 px-4">
                    <div className="text-xs font-bold text-gray-400">1. Shipping</div>
                    <div className="text-xs font-bold text-gray-900 border-b-2 border-black pb-1">2. Payment</div>
                    <div className="text-xs font-bold text-gray-400">3. Review</div>
                </div>

                <h2 className="text-center text-3xl font-extrabold text-gray-900 uppercase tracking-tight">Payment Method</h2>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
                    <form onSubmit={submitHandler}>
                        <div className="space-y-6">
                            {/* Stripe Option */}
                            <label className={`relative block rounded-lg border p-4 cursor-pointer focus:outline-none transition-all ${paymentMethod === 'Stripe' ? 'border-black ring-1 ring-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                <div className="flex items-center">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="Stripe"
                                        checked={paymentMethod === 'Stripe'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="h-4 w-4 text-black border-gray-300 focus:ring-0"
                                    />
                                    <div className="ml-4">
                                        <p className="text-sm font-bold text-gray-900">Secure Card Payment</p>
                                        <p className="text-xs text-gray-500 font-medium">Pay globally with Stripe (Credit / Debit)</p>
                                    </div>
                                </div>
                            </label>

                            {/* Cash on Delivery Option */}
                            <label className={`relative block rounded-lg border p-4 cursor-pointer focus:outline-none transition-all ${paymentMethod === 'CashOnDelivery' ? 'border-black ring-1 ring-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                <div className="flex items-center">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="CashOnDelivery"
                                        checked={paymentMethod === 'CashOnDelivery'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="h-4 w-4 text-black border-gray-300 focus:ring-0"
                                    />
                                    <div className="ml-4">
                                        <p className="text-sm font-bold text-gray-900">Cash on Delivery</p>
                                        <p className="text-xs text-gray-500 font-medium">Pay in person when your parcel arrives</p>
                                    </div>
                                </div>
                            </label>

                            {/* Bank Transfer Option */}
                            <label className={`relative block rounded-lg border p-4 cursor-pointer focus:outline-none transition-all ${paymentMethod === 'BankTransfer' ? 'border-black ring-1 ring-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                <div className="flex items-center">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="BankTransfer"
                                        checked={paymentMethod === 'BankTransfer'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="h-4 w-4 text-black border-gray-300 focus:ring-0"
                                    />
                                    <div className="ml-4">
                                        <p className="text-sm font-bold text-gray-900">Direct Bank Transfer</p>
                                        <p className="text-xs text-gray-500 font-medium">Transfer funds directly to our shop account</p>
                                    </div>
                                </div>
                            </label>

                            {/* Paystack Option */}
                            <label className={`relative block rounded-lg border p-4 cursor-pointer focus:outline-none transition-all ${paymentMethod === 'Paystack' ? 'border-black ring-1 ring-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                <div className="flex items-center">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="Paystack"
                                        checked={paymentMethod === 'Paystack'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="h-4 w-4 text-black border-gray-300 focus:ring-0"
                                    />
                                    <div className="ml-4">
                                        <p className="text-sm font-bold text-gray-900">Pay with Paystack</p>
                                        <p className="text-xs text-gray-500 font-medium">Fast & Secure payment gateway (Cards, Bank Transfer, USSD)</p>
                                    </div>
                                </div>
                            </label>
                        </div>

                        <div className="mt-8">
                            <button type="submit" className="w-full flex justify-center py-4 px-4 border border-transparent rounded-md shadow-sm text-base font-bold text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all uppercase tracking-widest">
                                Continue to Review
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Payment;
