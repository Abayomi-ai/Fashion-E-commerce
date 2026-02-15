import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaStar } from 'react-icons/fa';
import CartContext from '../context/CartContext';

/**
 * ProductDetails Page Component
 * Shows detailed information for a single product, including reviews, 
 * stock management, and options selection (size/color).
 */
const ProductDetails = () => {
    const { id } = useParams(); // Product ID from URL
    const navigate = useNavigate();

    // UI State
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1); // Selected quantity
    const [size, setSize] = useState(''); // Selected size
    const [color, setColor] = useState(''); // Selected color

    const { addToCart } = useContext(CartContext); // Cart management logic

    // Fetch product details on load
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`/api/products/${id}`);
                setProduct(data);
                // Default to first available size/color
                if (data.sizes.length > 0) setSize(data.sizes[0]);
                if (data.colors.length > 0) setColor(data.colors[0]);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching product details", error);
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    /**
     * Redirects to cart after adding the item with selected options
     */
    const addToCartHandler = () => {
        addToCart(product, qty, size, color);
        navigate('/cart');
    };

    if (loading) return <div className="flex justify-center mt-20"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div></div>;
    if (!product) return <div className="text-center mt-20">Product not found</div>;

    return (
        <div className="bg-white">
            <div className="pt-6 pb-16 sm:pb-24">
                <div className="mt-8 max-w-2xl mx-auto px-4 sm:px-6 lg:max-w-7xl lg:px-8">
                    <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
                        {/* Primary Product Image */}
                        <div className="flex-col-reverse flex">
                            <div className="w-full aspect-w-1 aspect-h-1">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-center object-cover sm:rounded-lg shadow-sm"
                                />
                            </div>
                        </div>

                        {/* Product Purchasing Interaction Section */}
                        <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{product.name}</h1>

                            <div className="mt-3">
                                <h2 className="sr-only">Product information</h2>
                                <p className="text-3xl text-gray-900">₦ {product.price?.toLocaleString()}</p>
                            </div>

                            {/* Aggregated Ratings */}
                            <div className="mt-3">
                                <div className="flex items-center">
                                    <div className="flex items-center">
                                        {[0, 1, 2, 3, 4].map((rating) => (
                                            <FaStar
                                                key={rating}
                                                className={`
                                                  ${product.rating > rating ? 'text-yellow-400' : 'text-gray-300'}
                                                  h-5 w-5 flex-shrink-0
                                                `}
                                                aria-hidden="true"
                                            />
                                        ))}
                                    </div>
                                    <p className="sr-only">{product.rating} out of 5 stars</p>
                                    <span className="ml-3 text-sm font-medium text-indigo-600">
                                        {product.numReviews} Verified Reviews
                                    </span>
                                </div>
                            </div>

                            {/* Product Narrative Description */}
                            <div className="mt-6">
                                <h3 className="sr-only">Description</h3>
                                <div className="text-base text-gray-700 space-y-6" dangerouslySetInnerHTML={{ __html: product.description }} />
                            </div>

                            <form className="mt-6">
                                {/* Color Variant Selection */}
                                {product.colors && product.colors.length > 0 && (
                                    <div className="mt-4">
                                        <h3 className="text-sm text-gray-600 font-medium uppercase tracking-wide">Color: {color}</h3>
                                        <div className="flex items-center space-x-3 mt-2">
                                            {product.colors.map((c) => (
                                                <button
                                                    key={c}
                                                    type="button"
                                                    className={`w-8 h-8 rounded-full border-2 focus:outline-none transition-all ${color === c ? 'border-black scale-110' : 'border-gray-200'}`}
                                                    style={{ backgroundColor: c.toLowerCase() === 'white' ? '#f0f0f0' : c.toLowerCase() }}
                                                    onClick={() => setColor(c)}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Size Variant Selection */}
                                {product.sizes && product.sizes.length > 0 && (
                                    <div className="mt-8">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-sm text-gray-900 font-medium uppercase tracking-wide">Size</h3>
                                            <button type="button" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">Size Guide</button>
                                        </div>

                                        <div className="grid grid-cols-4 gap-4 sm:grid-cols-8 lg:grid-cols-4 mt-2">
                                            {product.sizes.map((s) => (
                                                <button
                                                    key={s}
                                                    type="button"
                                                    disabled={product.countInStock === 0}
                                                    onClick={() => setSize(s)}
                                                    className={`
                                                        group relative border rounded-md py-3 px-4 flex items-center justify-center text-sm font-medium uppercase hover:bg-gray-50 focus:outline-none sm:flex-1
                                                        ${size === s ? 'bg-black text-white border-transparent' : 'border-gray-200 text-gray-900 shadow-sm'}
                                                        ${product.countInStock === 0 ? 'bg-gray-50 text-gray-200 cursor-not-allowed' : 'bg-white cursor-pointer'}
                                                    `}
                                                >
                                                    {s}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Inventory Selection (Quantity) */}
                                <div className="mt-8">
                                    <h3 className="text-sm text-gray-900 font-medium uppercase tracking-wide">Quantity</h3>
                                    <select
                                        value={qty}
                                        onChange={(e) => setQty(Number(e.target.value))}
                                        className="mt-2 block w-24 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-black focus:border-black sm:text-sm rounded-md"
                                    >
                                        {[...Array(product.countInStock).keys()].map((x) => (
                                            <option key={x + 1} value={x + 1}>
                                                {x + 1}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Checkout / Add to Cart Actions */}
                                <button
                                    type="button"
                                    onClick={addToCartHandler}
                                    disabled={product.countInStock === 0}
                                    className="mt-10 w-full bg-black border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                                >
                                    {product.countInStock === 0 ? 'Out of Stock' : 'Add to Bag'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
