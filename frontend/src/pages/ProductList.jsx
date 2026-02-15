import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaEdit, FaTrash, FaPlus, FaBoxOpen, FaBarcode, FaTags, FaStore } from 'react-icons/fa';
import AuthContext from '../context/AuthContext';

/**
 * ProductList Component (Admin)
 * Provides a comprehensive inventory management interface for store administrators.
 * Supports viewing all products, initiating the creation of new items, and deleting existing ones.
 */
const ProductList = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    // Inventory state
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [loadingCreate, setLoadingCreate] = useState(false);
    const [loadingDelete, setLoadingDelete] = useState(false);

    // Permission Guard: Restrict access to administrators only
    useEffect(() => {
        if (!user || !user.isAdmin) {
            navigate('/login');
        } else {
            fetchProducts();
        }
    }, [user, navigate]);

    /**
     * Retrieves the complete product catalog from the database
     */
    const fetchProducts = async () => {
        try {
            const { data } = await axios.get('/api/products');
            setProducts(data.products);
            setLoading(false);
        } catch (err) {
            setError('Inventory load failed: ' + (err.response?.data?.message || err.message));
            setLoading(false);
        }
    };

    /**
     * Admin action to permanently remove a product from the catalog
     */
    const deleteHandler = async (id) => {
        if (window.confirm('WARNING: Are you sure you want to delete this product? This action cannot be undone.')) {
            setLoadingDelete(true);
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                await axios.delete(`/api/products/${id}`, config);
                setLoadingDelete(false);
                fetchProducts(); // Refresh inventory list
            } catch (error) {
                alert('Deletion failed: ' + (error.response?.data?.message || error.message));
                setLoadingDelete(false);
            }
        }
    };

    /**
     * Admin action to create a new "draft" product item
     * On success, redirects the admin to the Edit page to fill in the details.
     */
    const createProductHandler = async () => {
        setLoadingCreate(true);
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            // POST request creates a template product with placeholder data
            const { data } = await axios.post('/api/products', {}, config);
            setLoadingCreate(false);
            navigate(`/admin/product/${data._id}/edit`);
        } catch (error) {
            alert('Draft creation failed: ' + (error.response?.data?.message || error.message));
            setLoadingCreate(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            {/* Control Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 border-b border-gray-100 pb-8">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Inventory Control</h1>
                    <p className="text-gray-500 text-sm font-medium mt-1 uppercase tracking-widest">Global Product Registry</p>
                </div>
                <button
                    onClick={createProductHandler}
                    disabled={loadingCreate}
                    className="flex items-center px-8 py-4 rounded-xl shadow-lg text-sm font-black text-white bg-indigo-600 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50 uppercase tracking-widest"
                >
                    <FaPlus className="mr-2" /> {loadingCreate ? 'Initializing...' : 'Add New Item'}
                </button>
            </div>

            {loading ? (
                <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div></div>
            ) : error ? (
                <div className="bg-red-50 text-red-700 p-6 rounded-2xl border border-red-100 font-bold uppercase text-xs tracking-widest">{error}</div>
            ) : (
                <div className="flex flex-col bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Sku / ID</th>
                                    <th className="px-6 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Product Details</th>
                                    <th className="px-6 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Retail Price</th>
                                    <th className="px-6 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Classification</th>
                                    <th className="px-6 py-5 text-left text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Brand Label</th>
                                    <th className="relative px-6 py-5 text-right text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Modifications</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-100">
                                {products.map((product) => (
                                    <tr key={product._id} className="hover:bg-indigo-50/30 transition-colors">
                                        <td className="px-6 py-6 whitespace-nowrap text-[11px] font-bold text-gray-400 font-mono italic">
                                            #{product._id.substring(product._id.length - 8)}
                                        </td>
                                        <td className="px-6 py-6 whitespace-nowrap">
                                            <div className="text-sm font-bold text-gray-900 uppercase tracking-tight">{product.name}</div>
                                        </td>
                                        <td className="px-6 py-6 whitespace-nowrap text-sm font-black text-indigo-600">
                                            ₦ {product.price ? product.price.toLocaleString() : '0'}
                                        </td>
                                        <td className="px-6 py-6 whitespace-nowrap">
                                            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-[10px] font-bold uppercase tracking-tighter">
                                                {product.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-6 whitespace-nowrap text-[11px] font-bold text-gray-500 uppercase tracking-widest">
                                            {product.brand}
                                        </td>
                                        <td className="px-6 py-6 whitespace-nowrap text-right text-xs font-bold space-x-4">
                                            <Link
                                                to={`/admin/product/${product._id}/edit`}
                                                className="inline-flex items-center text-indigo-600 hover:text-indigo-800 transition-colors uppercase tracking-widest"
                                            >
                                                <FaEdit className="mr-1" /> Edit
                                            </Link>
                                            <button
                                                onClick={() => deleteHandler(product._id)}
                                                className="inline-flex items-center text-red-400 hover:text-red-600 transition-colors uppercase tracking-widest"
                                            >
                                                <FaTrash className="mr-1" /> Purge
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductList;
