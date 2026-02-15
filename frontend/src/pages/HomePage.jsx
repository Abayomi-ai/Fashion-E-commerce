import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

/**
 * HomePage Component
 * The main landing page featuring a hero banner, category links, and featured products.
 */
const HomePage = () => {
    const [products, setProducts] = useState([]); // State for featured products
    const [loading, setLoading] = useState(true); // Loading indicator state
    const [error, setError] = useState(null); // Error message state
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Array of 7 premium fashion images for the hero carousel
    const heroImages = [
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=80",
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=80",
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=2000&q=80",
        "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=2000&q=80",
        "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=2000&q=80",
        "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?auto=format&fit=crop&w=2000&q=80",
        "https://images.unsplash.com/photo-1539109132381-31a15b2241a4?auto=format&fit=crop&w=2000&q=80"
    ];

    // Carousel logic: Switch image every 2 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
        }, 2000);
        return () => clearInterval(interval);
    }, [heroImages.length]);

    // Fetch featured products on component mount
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get('/api/products');
                // Use a subset of products as "featured"
                setProducts(data.products);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="bg-white">
            {/* Hero Section - Full Width Overlay */}
            <div className="relative h-[600px] lg:h-[800px] flex items-center justify-center overflow-hidden">
                {/* Background Image Carousel with Crossfade */}
                <div className="absolute inset-0 z-0">
                    {heroImages.map((img, index) => (
                        <img
                            key={index}
                            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                                }`}
                            src={img}
                            alt={`High-End Fashion Editorial ${index + 1}`}
                        />
                    ))}
                    {/* Dark Overlay for readability */}
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
                </div>

                {/* Centered Content */}
                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <div className="inline-block px-6 py-2 mb-8 text-[11px] font-black tracking-[0.4em] uppercase text-white bg-indigo-600/80 backdrop-blur-sm rounded-full animate-pulse shadow-lg">
                        Premium Selection '26
                    </div>
                    <h1 className="text-5xl sm:text-8xl font-black tracking-tight leading-none uppercase mb-8 drop-shadow-2xl">
                        Summer <br />
                        <span className="text-indigo-400 italic">Styles</span> are <br />
                        Finally Here
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-200 font-medium mb-12 leading-relaxed drop-shadow-md">
                        Experience the intersection of comfort and high-fashion.
                        Our latest sustainable collection is designed for the modern trendsetter.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <a href="/shop" className="px-12 py-5 bg-white text-black text-xs font-black uppercase tracking-[0.2em] rounded-full shadow-2xl hover:bg-indigo-600 hover:text-white hover:-translate-y-1 transition-all active:scale-95">
                            Explore Store
                        </a>
                        <a href="/shop" className="px-12 py-5 bg-transparent text-white border-2 border-white/50 text-xs font-black uppercase tracking-[0.2em] rounded-full hover:bg-white hover:text-black transition-all active:scale-95">
                            New Arrivals
                        </a>
                    </div>
                </div>

                {/* Scrolling Indicator Decor */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white">Scroll</span>
                    <div className="w-1 h-12 bg-gradient-to-b from-white to-transparent rounded-full"></div>
                </div>
            </div>

            {/* Shop by Category Section */}
            <div className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 mb-8">Shop by Category</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { name: 'Men', image: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=800&q=80', link: '/shop?category=Men' },
                            { name: 'Women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80', link: '/shop?category=Women' },
                            { name: 'Accessories', image: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=800&q=80', link: '/shop?category=Accessories' },
                            { name: 'Shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80', link: '/shop?category=Shoes' },
                        ].map((cat) => (
                            <a key={cat.name} href={cat.link} className="group relative rounded-lg overflow-hidden h-64 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                                    <span className="text-white text-2xl font-bold uppercase tracking-widest">{cat.name}</span>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Featured Products Section */}
            <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
                <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 mb-6">Featured Products</h2>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
                    </div>
                ) : error ? (
                    <div className="text-red-500 text-center">{error}</div>
                ) : (
                    <div className="mt-6 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                        {products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default HomePage;
