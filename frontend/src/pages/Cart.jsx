import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import CartContext from '../context/CartContext';

/**
 * Shopping Cart Page Component
 * Allows users to review items, adjust quantities, or remove items before checkout.
 */
const Cart = () => {
    // Destructure cart state and actions from global context
    const { cartItems, removeFromCart, addToCart } = useContext(CartContext);
    const navigate = useNavigate();

    /**
     * Redirects users to the login/shipping flow
     */
    const checkoutHandler = () => {
        // Appends redirect query to login for seamless post-auth workflow
        navigate('/login?redirect=shipping');
    };

    return (
        <div className="bg-white">
            <div className="max-w-2xl mx-auto pt-16 pb-24 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">Your Shopping Cart</h1>

                <div className="mt-12 lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start xl:gap-x-16">
                    {/* Item List Section */}
                    <section aria-labelledby="cart-heading" className="lg:col-span-7">
                        <h2 id="cart-heading" className="sr-only">Items in your shopping cart</h2>

                        {cartItems.length === 0 ? (
                            <div className="text-center py-24 bg-gray-50 rounded-xl">
                                <p className="text-gray-500 text-lg">Your cart is currently empty.</p>
                                <Link to="/shop" className="mt-4 inline-block px-8 py-3 bg-black text-white rounded-md font-medium hover:bg-gray-800 transition-colors">
                                    Browse Our Collections
                                </Link>
                            </div>
                        ) : (
                            <ul className="border-t border-b border-gray-200 divide-y divide-gray-200">
                                {cartItems.map((item) => (
                                    <li key={`${item.product}-${item.size}-${item.color}`} className="py-6 sm:py-8">
                                        <div className="flex items-start">
                                            {/* Product Thumbnail */}
                                            <div className="flex-shrink-0">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-24 h-24 rounded-md object-center object-cover sm:w-32 sm:h-32 shadow-sm border border-gray-100"
                                                />
                                            </div>

                                            {/* Details Section */}
                                            <div className="ml-4 flex-1">
                                                <div className="flex flex-col">
                                                    <h3 className="text-base sm:text-lg font-medium text-gray-900 leading-tight">
                                                        <Link to={`/product/${item.product}`}>
                                                            {item.name}
                                                        </Link>
                                                    </h3>

                                                    {/* Price Section */}
                                                    <div className="mt-1 flex flex-col">
                                                        <span className="text-xl font-bold">₦ {item.price.toLocaleString()}</span>
                                                        <div className="flex items-center gap-2 mt-0.5">
                                                            <span className="text-sm text-gray-400 line-through">₦ {(item.price * 1.43).toLocaleString()}</span>
                                                            <span className="bg-[#feefea] text-[#f68b1e] text-[10px] font-bold px-1.5 py-0.5 rounded">
                                                                -43%
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {/* Stock and Branding */}
                                                    <p className="mt-1 text-xs text-green-600 font-medium">In Stock</p>
                                                    <div className="mt-2 flex items-center">
                                                        <span className="font-black text-[#1a1a1a] text-[10px] tracking-tighter mr-1 italic">ABDIDO</span>
                                                        <div className="flex items-center text-[#f68b1e] font-bold text-[10px]">
                                                            <span className="mr-1">🚀</span>
                                                            <span className="uppercase tracking-widest">Express</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Bottom Actions: Remove and Quantity */}
                                                <div className="mt-4 flex items-center justify-between">
                                                    <button
                                                        onClick={() => removeFromCart(item.product)}
                                                        className="text-black font-bold text-sm uppercase hover:text-red-600 transition-colors flex items-center gap-2"
                                                    >
                                                        <FaTrash className="sm:hidden" />
                                                        <span className="hidden sm:inline">Remove</span>
                                                        <span className="sm:hidden">Remove</span>
                                                    </button>

                                                    <div className="flex items-center gap-4">
                                                        <button
                                                            className="w-8 h-8 rounded-md bg-[#ffe0b2] text-[#f57c00] flex items-center justify-center font-bold text-xl hover:bg-[#ffcc80] transition-colors disabled:opacity-50"
                                                            disabled={item.qty <= 1}
                                                            onClick={() => addToCart(item, -1, item.size, item.color)}
                                                        >
                                                            -
                                                        </button>
                                                        <span className="text-base font-bold min-w-[20px] text-center">{item.qty}</span>
                                                        <button
                                                            className="w-8 h-8 rounded-md bg-[#f57c00] text-white flex items-center justify-center font-bold text-xl hover:bg-[#e65100] transition-colors"
                                                            onClick={() => addToCart(item, 1, item.size, item.color)}
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>

                    {/* Order Summary / Total Section */}
                    <section
                        aria-labelledby="summary-heading"
                        className="mt-16 bg-gray-50 rounded-lg px-4 py-6 sm:p-6 lg:p-8 lg:mt-0 lg:col-span-5"
                    >
                        <h2 id="summary-heading" className="text-lg font-bold text-gray-900 uppercase tracking-widest border-b border-gray-200 pb-4">
                            Summary
                        </h2>

                        <dl className="mt-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <dt className="text-sm text-gray-600">Bag Subtotal</dt>
                                <dd className="text-sm font-medium text-gray-900">
                                    ₦ {cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toLocaleString()}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                                <dt className="text-sm text-gray-600">Standard Shipping</dt>
                                <dd className="text-sm font-medium text-green-600 font-bold uppercase">Free</dd>
                            </div>
                            <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
                                <dt className="text-xl font-bold text-gray-900">Estimated Total</dt>
                                <dd className="text-xl font-bold text-gray-900">
                                    ₦ {cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toLocaleString()}
                                </dd>
                            </div>
                        </dl>

                        <div className="mt-8">
                            <button
                                type="button"
                                onClick={checkoutHandler}
                                disabled={cartItems.length === 0}
                                className="w-full bg-black border border-transparent rounded-md shadow-sm py-4 px-4 text-base font-bold text-white uppercase tracking-widest hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
                            >
                                Secure Checkout
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Cart;
