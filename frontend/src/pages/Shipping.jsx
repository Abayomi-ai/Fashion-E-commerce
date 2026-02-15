import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import CartContext from '../context/CartContext';

/**
 * Shipping Page Component
 * Step 1 of the checkout process. Collects delivery information.
 * Persists data to localStorage to maintain state across pages.
 */
const Shipping = () => {
    const { cartItems } = useContext(CartContext);
    const navigate = useNavigate();

    // Initialize state from localStorage if user has previously entered data
    const [address, setAddress] = useState(localStorage.getItem('shippingAddress') ? JSON.parse(localStorage.getItem('shippingAddress')).address : '');
    const [city, setCity] = useState(localStorage.getItem('shippingAddress') ? JSON.parse(localStorage.getItem('shippingAddress')).city : '');
    const [postalCode, setPostalCode] = useState(localStorage.getItem('shippingAddress') ? JSON.parse(localStorage.getItem('shippingAddress')).postalCode : '');
    const [country, setCountry] = useState(localStorage.getItem('shippingAddress') ? JSON.parse(localStorage.getItem('shippingAddress')).country : '');

    /**
     * Handles shipping form submission
     */
    const submitHandler = (e) => {
        e.preventDefault();
        // Save to localStorage for persistence
        const shippingAddress = { address, city, postalCode, country };
        localStorage.setItem('shippingAddress', JSON.stringify(shippingAddress));

        // Advance to next checkout step
        navigate('/payment');
    };

    // Redirect to cart if empty (Sanity check)
    if (cartItems.length === 0) {
        navigate('/cart');
    }

    return (
        <div className="min-h-full flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gray-50">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                {/* Checkout Progress Indicator Placeholder */}
                <div className="flex justify-between items-center mb-8 px-4">
                    <div className="text-xs font-bold text-gray-900 border-b-2 border-black pb-1">1. Shipping</div>
                    <div className="text-xs font-bold text-gray-400">2. Payment</div>
                    <div className="text-xs font-bold text-gray-400">3. Review</div>
                </div>

                <h2 className="text-center text-3xl font-extrabold text-gray-900 uppercase tracking-tight">Delivery Details</h2>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
                    <form className="space-y-6" onSubmit={submitHandler}>
                        <div>
                            <label htmlFor="address" className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Street Address</label>
                            <div className="mt-1">
                                <input type="text" id="address" required placeholder="123 Main St" value={address} onChange={(e) => setAddress(e.target.value)} className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-black focus:border-black sm:text-sm" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="city" className="block text-sm font-bold text-gray-700 uppercase tracking-wide">City</label>
                                <div className="mt-1">
                                    <input type="text" id="city" required placeholder="London" value={city} onChange={(e) => setCity(e.target.value)} className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-black focus:border-black sm:text-sm" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="postalCode" className="block text-sm font-bold text-gray-700 uppercase tracking-wide">ZIP / Postal</label>
                                <div className="mt-1">
                                    <input type="text" id="postalCode" required placeholder="E1 6AN" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-black focus:border-black sm:text-sm" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="country" className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Country</label>
                            <div className="mt-1">
                                <input type="text" id="country" required placeholder="United Kingdom" value={country} onChange={(e) => setCountry(e.target.value)} className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-black focus:border-black sm:text-sm" />
                            </div>
                        </div>

                        <div>
                            <button type="submit" className="w-full flex justify-center py-4 px-4 border border-transparent rounded-md shadow-sm text-base font-bold text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all uppercase tracking-widest">
                                Continue to Payment
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Shipping;
