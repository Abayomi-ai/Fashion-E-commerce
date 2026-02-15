import React, { useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBox, FaUsers, FaClipboardList, FaPlus, FaChartLine } from 'react-icons/fa';
import AuthContext from '../context/AuthContext';

/**
 * AdminDashboard Component
 * Serves as the primary control center for store administrators.
 * Provides quick access to product management, user administration, and order oversight.
 */
const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    // Permission Guard: Redirect non-admins to login
    useEffect(() => {
        if (!user || !user.isAdmin) {
            navigate('/login');
        }
    }, [user, navigate]);

    // Dashboard navigation items configuration
    const adminCards = [
        {
            title: 'Inventory',
            description: 'Manage products, update stock, and modify pricing.',
            icon: <FaBox className="text-3xl text-indigo-600" />,
            link: '/admin/productlist',
            color: 'bg-indigo-50 border-indigo-100',
            button: 'Manage Products'
        },
        {
            title: 'Orders',
            description: 'Process shipments and verify bank transfer payments.',
            icon: <FaClipboardList className="text-3xl text-green-600" />,
            link: '/admin/orderlist',
            color: 'bg-green-50 border-green-100',
            button: 'View Orders'
        },
        {
            title: 'User Base',
            description: 'Manage user accounts and administrative permissions.',
            icon: <FaUsers className="text-3xl text-purple-600" />,
            link: '/admin/userlist',
            color: 'bg-purple-50 border-purple-100',
            button: 'Manage Users'
        },
        {
            title: 'Add Product',
            description: 'Create new fashion items and upload high-res imagery.',
            icon: <FaPlus className="text-3xl text-orange-600" />,
            link: '/admin/product/create',
            color: 'bg-orange-50 border-orange-100',
            button: 'New Item'
        }
    ];

    return (
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 bg-white min-h-screen">
            {/* Header Section */}
            <div className="mb-12 border-l-8 border-indigo-600 pl-6">
                <h1 className="text-4xl font-black text-gray-900 tracking-tight uppercase">Admin Console</h1>
                <p className="mt-2 text-lg text-gray-500 font-medium">Welcome back, <span className="text-black font-bold">{user?.name}</span>. Oversee your shop operations here.</p>
            </div>

            {/* Navigation Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {adminCards.map((card, index) => (
                    <div key={index} className={`group p-8 rounded-3xl border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${card.color}`}>
                        <div className="mb-6 bg-white w-16 h-16 rounded-2xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                            {card.icon}
                        </div>
                        <h2 className="text-xl font-extrabold text-gray-900 mb-2 uppercase tracking-tight">{card.title}</h2>
                        <p className="text-gray-500 text-sm mb-8 font-medium leading-relaxed">
                            {card.description}
                        </p>
                        <Link
                            to={card.link}
                            className="inline-flex items-center text-xs font-black uppercase tracking-widest text-indigo-600 group-hover:text-indigo-800 transition-colors"
                        >
                            {card.button} <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                        </Link>
                    </div>
                ))}
            </div>

            {/* Quick Stats Placeholder or Future Feature Section */}
            <div className="mt-16 p-8 rounded-3xl bg-gray-900 text-white flex flex-col md:flex-row items-center justify-between shadow-xl">
                <div>
                    <h3 className="text-2xl font-bold mb-2 flex items-center">
                        <FaChartLine className="mr-3 text-indigo-400" /> Performance Insights
                    </h3>
                    <p className="text-gray-400 text-sm font-medium italic">Detailed analytics and sales reports are currently in development.</p>
                </div>
                <button disabled className="mt-6 md:mt-0 px-6 py-3 bg-gray-800 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-400 cursor-not-allowed border border-gray-700">
                    View Reports
                </button>
            </div>
        </div>
    );
};

export default AdminDashboard;
