import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

/**
 * ProductCard Component
 * A reusable card layout to display product previews in lists and carousels.
 * @param {Object} product - The product object to display
 */
const ProductCard = ({ product }) => {
    return (
        <div className="group relative">
            {/* Product Image Container */}
            <div className="w-full min-h-80 bg-gray-200 aspect-w-1 aspect-h-1 rounded-md overflow-hidden group-hover:opacity-75 lg:h-80 lg:aspect-none">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-center object-cover lg:w-full lg:h-full"
                />
            </div>
            {/* Product Details Section */}
            <div className="mt-4 flex justify-between">
                <div>
                    <h3 className="text-sm text-gray-700 font-semibold">
                        <Link to={`/product/${product._id}`}>
                            {/* Absolute overlay ensures the entire card area is clickable */}
                            <span aria-hidden="true" className="absolute inset-0" />
                            {product.name}
                        </Link>
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                    {/* Ratings Display */}
                    <div className="flex items-center mt-1">
                        <FaStar className="text-yellow-400 h-4 w-4" />
                        <span className="text-xs text-gray-500 ml-1">
                            {product.rating} ({product.numReviews} Reviews)
                        </span>
                    </div>
                </div>
                {/* Product Price */}
                <p className="text-sm font-medium text-gray-900">₦ {product.price ? product.price.toLocaleString() : '0'}</p>
            </div>
        </div>
    );
};

export default ProductCard;
