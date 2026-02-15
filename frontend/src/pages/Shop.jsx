import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

/**
 * Shop Page Component
 * Displays a filtered list of products based on category or search keyword.
 */
const Shop = () => {
    const [products, setProducts] = useState([]); // List of products to display
    const [loading, setLoading] = useState(true); // Loading state
    const location = useLocation(); // Hook to access URL parameters

    // Extract category and keyword from URL query string
    const queryParams = new URLSearchParams(location.search);
    const category = queryParams.get('category');
    const keyword = queryParams.get('keyword');

    // Fetch products whenever category or keyword changes
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                let url = '/api/products';
                const params = [];
                if (category) params.push(`category=${category}`);
                if (keyword) params.push(`keyword=${keyword}`);

                // Build query string if filters are present
                if (params.length > 0) {
                    url += `?${params.join('&')}`;
                }

                const { data } = await axios.get(url);
                setProducts(data.products);
            } catch (error) {
                console.error("Failed to fetch products", error);
            }
            setLoading(false);
        };

        fetchProducts();
    }, [category, keyword]);

    /**
     * Returns a dynamic banner image based on the selected category
     */
    const getBanner = (cat) => {
        switch (cat) {
            case 'Men': return 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=2000&q=80';
            case 'Women': return 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=80';
            case 'Accessories': return 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=2000&q=80';
            case 'Shoes': return 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=2000&q=80';
            default: return 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000&q=80';
        }
    };

    return (
        <div className="bg-white">
            {/* Dynamic Category Banner */}
            <div className="relative bg-gray-900 h-64 sm:h-80 overflow-hidden">
                <img
                    src={getBanner(category)}
                    alt={category || 'Shop All'}
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white uppercase underline decoration-indigo-500 decoration-4 underline-offset-8">
                        {category ? `${category}` : 'All Collections'}
                    </h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
                <div className="pt-12 pb-24 lg:grid lg:grid-cols-3 lg:gap-x-8 xl:grid-cols-4">
                    {/* Sidebar Filters */}
                    <aside>
                        <h2 className="sr-only">Filters</h2>
                        <div className="hidden lg:block">
                            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2">Collections</h3>
                            <ul className="mt-4 space-y-4 text-sm font-medium text-gray-600">
                                <li><a href="/shop" className="hover:text-indigo-600">View All</a></li>
                                <li><a href="/shop?category=Men" className="hover:text-indigo-600">Men's Fashion</a></li>
                                <li><a href="/shop?category=Women" className="hover:text-indigo-600">Women's Fashion</a></li>
                                <li><a href="/shop?category=Shoes" className="hover:text-indigo-600">Footwear</a></li>
                                <li><a href="/shop?category=Accessories" className="hover:text-indigo-600">Accessories</a></li>
                            </ul>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <section aria-labelledby="product-heading" className="mt-6 lg:mt-0 lg:col-span-2 xl:col-span-3">
                        <h2 id="product-heading" className="sr-only">Products</h2>

                        {loading ? (
                            <div className="flex justify-center items-center h-64">
                                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
                                {products.map((product) => (
                                    <ProductCard key={product._id} product={product} />
                                ))}
                            </div>
                        )}
                        {/* Empty results state */}
                        {products.length === 0 && !loading && (
                            <div className="text-center py-24 bg-gray-50 rounded-xl">
                                <p className="text-xl text-gray-500 font-medium">No products found matching your criteria.</p>
                                <a href="/shop" className="mt-4 inline-block text-indigo-600 font-semibold hover:underline">Clear all filters</a>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Shop;
