import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

/**
 * ProductEdit Component (Admin)
 * Enables administrators to modify existing product information, including basic metadata,
 * pricing, stock levels, and specialized attributes like sizes and colors.
 */
const ProductEdit = () => {
    const { id } = useParams(); // Product ID from URL
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    // Form state management
    const [name, setName] = useState('');
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState('');
    const [category, setCategory] = useState('');
    const [countInStock, setCountInStock] = useState(0);
    const [description, setDescription] = useState('');
    const [sizes, setSizes] = useState([]);
    const [colors, setColors] = useState([]);

    // UI state
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Permission Guard & Data Fetching
    useEffect(() => {
        if (!user || !user.isAdmin) {
            navigate('/login');
            return;
        }

        /**
         * Loads the current product data into the form
         */
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`/api/products/${id}`);
                setName(data.name);
                setPrice(data.price);
                setImage(data.image);
                setCategory(data.category);
                setCountInStock(data.countInStock);
                setDescription(data.description);
                setSizes(data.sizes || []);
                setColors(data.colors || []);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch product details.');
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id, user, navigate]);

    /**
     * Submits the updated product data to the server
     */
    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };

            // API PUT request to persist changes
            await axios.put(
                `/api/products/${id}`,
                {
                    name,
                    price,
                    image,
                    category,
                    description,
                    countInStock,
                    sizes,
                    colors
                },
                config
            );

            alert('Product updated successfully!');
            navigate('/admin/productlist');
        } catch (error) {
            setError(error.response?.data?.message || 'Update failed. Please try again.');
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <Link to="/admin/productlist" className="inline-flex items-center text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors mb-8">
                ← Back to Inventory
            </Link>

            <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl border border-gray-100">
                <h1 className="text-3xl font-black text-gray-900 mb-10 uppercase tracking-tighter">Edit Apparel Details</h1>

                {loading ? (
                    <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-black"></div></div>
                ) : error ? (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl font-bold text-xs uppercase mb-6 tracking-widest border border-red-100">{error}</div>
                ) : (
                    <form onSubmit={submitHandler} className="space-y-8">
                        {/* Section: Basic Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Product Name</label>
                                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm font-bold focus:ring-2 focus:ring-indigo-600 outline-none transition-all shadow-inner" placeholder="e.g. Vintage Leather Jacket" />
                            </div>
                            <div className="space-y-4">
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Price (USD)</label>
                                <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm font-bold focus:ring-2 focus:ring-indigo-600 outline-none transition-all shadow-inner" />
                            </div>
                        </div>

                        {/* Section: Catalog Data */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Category</label>
                                <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm font-bold focus:ring-2 focus:ring-indigo-600 outline-none transition-all shadow-inner" />
                            </div>
                            <div className="space-y-4">
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Stock Units</label>
                                <input type="number" value={countInStock} onChange={(e) => setCountInStock(e.target.value)} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm font-bold focus:ring-2 focus:ring-indigo-600 outline-none transition-all shadow-inner" />
                            </div>
                        </div>

                        {/* Section: Media */}
                        <div className="space-y-4">
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Product Image</label>
                            <div className="flex flex-col md:flex-row gap-4">
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        value={image}
                                        onChange={(e) => setImage(e.target.value)}
                                        className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm font-bold focus:ring-2 focus:ring-indigo-600 outline-none transition-all shadow-inner"
                                        placeholder="Image URL"
                                    />
                                </div>
                                <div className="flex-1 relative">
                                    <input
                                        type="file"
                                        onChange={async (e) => {
                                            const file = e.target.files[0];
                                            const formData = new FormData();
                                            formData.append('image', file);
                                            try {
                                                const config = {
                                                    headers: {
                                                        'Content-Type': 'multipart/form-data',
                                                        Authorization: `Bearer ${user.token}`,
                                                    },
                                                };
                                                const { data } = await axios.post('/api/products/upload', formData, config);
                                                setImage(data);
                                                alert('Image uploaded successfully!');
                                            } catch (error) {
                                                console.error(error);
                                                alert('Upload failed');
                                            }
                                        }}
                                        className="hidden"
                                        id="product-image-upload"
                                    />
                                    <label
                                        htmlFor="product-image-upload"
                                        className="w-full bg-indigo-50 text-indigo-700 px-5 py-4 rounded-2xl text-sm font-black uppercase tracking-widest cursor-pointer hover:bg-indigo-100 transition-all flex items-center justify-center border-2 border-dashed border-indigo-200"
                                    >
                                        Upload from Device
                                    </label>
                                </div>
                            </div>
                            {/* Image Preview */}
                            {image && (
                                <div className="mt-4">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Image Preview</p>
                                    <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-gray-100 shadow-sm">
                                        <img src={image} alt="Preview" className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Section: Variants (Array handling) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Sizes (CSV)</label>
                                <input type="text" value={sizes.join(', ')} onChange={(e) => setSizes(e.target.value.split(',').map(s => s.trim()))} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm font-bold focus:ring-2 focus:ring-indigo-600 outline-none transition-all shadow-inner" placeholder="S, M, L, XL" />
                            </div>
                            <div className="space-y-4">
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Colors (CSV)</label>
                                <input type="text" value={colors.join(', ')} onChange={(e) => setColors(e.target.value.split(',').map(c => c.trim()))} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm font-bold focus:ring-2 focus:ring-indigo-600 outline-none transition-all shadow-inner" placeholder="Black, Tan, Blue" />
                            </div>
                        </div>

                        {/* Section: Description */}
                        <div className="space-y-4 text-indigo-400">
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Marketing Copy / Description</label>
                            <textarea rows={5} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-gray-50 border-none rounded-3xl px-6 py-5 text-sm font-bold focus:ring-2 focus:ring-indigo-600 outline-none transition-all shadow-inner resize-none" placeholder="Provide a compelling description of the garment..." />
                        </div>

                        {/* CTA Section */}
                        <div className="pt-6 border-t border-gray-100">
                            <button type="submit" className="w-full py-5 bg-black text-white rounded-2xl text-sm font-black uppercase tracking-[0.2em] shadow-xl hover:bg-gray-800 active:scale-95 transition-all">
                                Commit Changes
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default ProductEdit;
