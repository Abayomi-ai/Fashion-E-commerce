import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

/**
 * User Profile Page Component
 * Allows users to update their personal information and view their order history.
 */
const Profile = () => {
    // Info update form state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Feedback states
    const [message, setMessage] = useState(null);
    const [success, setSuccess] = useState(null);

    // Order history state
    const [orders, setOrders] = useState([]);
    const [loadingOrders, setLoadingOrders] = useState(true);
    const [orderError, setOrderError] = useState('');

    const { user, updateProfile } = useContext(AuthContext); // Profile management logic
    const navigate = useNavigate();

    // Effect: Load initial profile data and order history on mount
    useEffect(() => {
        if (!user) {
            // Protect page: Redirect guests to login
            navigate('/login');
        } else {
            // Populate form with current user data
            setName(user.name);
            setEmail(user.email);
            fetchOrders();
        }
    }, [navigate, user]);

    /**
     * Fetches the user's order history from the backend
     */
    const fetchOrders = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`, // Auth token required
                },
            };
            const { data } = await axios.get('/api/orders/myorders', config);
            setOrders(data);
            setLoadingOrders(false);
        } catch (error) {
            setOrderError(error.response && error.response.data.message ? error.response.data.message : error.message);
            setLoadingOrders(false);
        }
    }

    /**
     * Handles profile update form submission
     */
    const submitHandler = async (e) => {
        e.preventDefault();
        setMessage(null);
        setSuccess(null);

        // Validation: Passwords must match
        if (password !== confirmPassword) {
            setMessage('Passwords do not match');
        } else {
            try {
                // Calls updateProfile from context
                await updateProfile({ id: user._id, name, email, password });
                setSuccess('Profile Updated Successfully');
                // Clear password fields after success
                setPassword('');
                setConfirmPassword('');
            } catch (err) {
                setMessage(err);
            }
        }
    };

    return (
        <div className="bg-white">
            <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-x-12">
                    {/* User Info Update Section */}
                    <div className="lg:col-span-4">
                        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 border-b pb-4">Account Settings</h2>
                        <form className="mt-8 space-y-6" onSubmit={submitHandler}>
                            {/* Feedback Messages */}
                            {message && <div className="p-3 bg-red-50 text-red-700 text-sm font-medium rounded border border-red-100">{message}</div>}
                            {success && <div className="p-3 bg-green-50 text-green-700 text-sm font-medium rounded border border-green-100">{success}</div>}

                            <div>
                                <label htmlFor="name" className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Name</label>
                                <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black sm:text-sm" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Email</label>
                                <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black sm:text-sm" />
                            </div>
                            <div>
                                <label htmlFor="password" className="block text-sm font-bold text-gray-700 uppercase tracking-wide">New Password</label>
                                <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black sm:text-sm" placeholder="••••••••" />
                            </div>
                            <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Confirm New Password</label>
                                <input type="password" id="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black sm:text-sm" placeholder="••••••••" />
                            </div>
                            <button type="submit" className="w-full bg-black border border-transparent rounded-md shadow-sm py-3 px-4 inline-flex justify-center text-sm font-bold text-white uppercase tracking-widest hover:bg-gray-800 transition-colors">Update Profile</button>
                        </form>
                    </div>

                    {/* Order History Section */}
                    <div className="mt-16 lg:mt-0 lg:col-span-8">
                        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 border-b pb-4">Order History</h2>
                        {loadingOrders ? (
                            <div className="flex justify-center items-center h-40">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                            </div>
                        ) : orderError ? (
                            <div className="mt-6 text-red-500 font-medium">{orderError}</div>
                        ) : (
                            <div className="mt-6 overflow-x-auto shadow-sm ring-1 ring-black ring-opacity-5 rounded-lg">
                                <table className="min-w-full divide-y divide-gray-300">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Order ID</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Total</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Payment</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Tracking</th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {orders.map((order) => (
                                            <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{order._id.substring(order._id.length - 8)}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.createdAt.substring(0, 10)}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">₦ {order.totalPrice.toLocaleString()}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {order.isPaid ? (
                                                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-green-100 text-green-800">Paid</span>
                                                    ) : (
                                                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-red-100 text-red-800">Unpaid</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {order.isDelivered ? (
                                                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-blue-100 text-blue-800">Arrived</span>
                                                    ) : (
                                                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-yellow-100 text-yellow-800">In Transit</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold">
                                                    <a href={`/order/${order._id}`} className="text-indigo-600 hover:text-indigo-900 uppercase tracking-tighter">Details</a>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                        {orders.length === 0 && !loadingOrders && (
                            <div className="mt-12 text-center">
                                <p className="text-gray-500 italic">You haven't placed any orders yet.</p>
                                <a href="/shop" className="mt-4 inline-block text-indigo-600 font-bold hover:underline">Start Shopping</a>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
