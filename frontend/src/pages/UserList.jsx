import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { FaTrash, FaCheck, FaTimes, FaUserShield, FaEnvelope, FaIdBadge } from 'react-icons/fa';

/**
 * UserList Component (Admin)
 * Provides an administrative interface to monitor and manage the user database.
 * Displays user identity, contact info, and administrative status.
 * Allows permanent deletion of user accounts from the system.
 */
const UserList = () => {
    // State management for user data and UI feedback
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Auth context for token-based API calls
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    // Permission Guard: Only admins can view this page
    useEffect(() => {
        if (user && user.isAdmin) {
            fetchUsers();
        } else {
            navigate('/login');
        }
    }, [user, navigate]);

    /**
     * Fetches all registered users from the backend
     */
    const fetchUsers = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get('/api/users', config);
            setUsers(data);
            setLoading(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load user directory.');
            setLoading(false);
        }
    };

    /**
     * Admin action to delete a user account
     * Includes a confirmation dialog to prevent accidental deletion.
     */
    const deleteHandler = async (id) => {
        if (window.confirm('CRITICAL: Are you sure you want to delete this user? This action will immediately revoke their access.')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                await axios.delete(`/api/users/${id}`, config);
                fetchUsers(); // Refresh the list after deletion
                alert('User account purged successfully.');
            } catch (err) {
                alert('Deletion failed: ' + (err.response?.data?.message || err.message));
            }
        }
    };

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-10 border-b-2 border-gray-100 pb-6">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Identity Management</h1>
                    <p className="text-gray-500 text-sm font-medium mt-1 uppercase tracking-widest">Global User Directory</p>
                </div>
                <div className="bg-purple-50 text-purple-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest flex items-center shadow-sm">
                    <FaUserShield className="mr-2" /> Admin Authority
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center mt-20">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600"></div>
                </div>
            ) : error ? (
                <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 font-bold uppercase text-xs tracking-widest">{error}</div>
            ) : (
                <div className="bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50 uppercase tracking-[0.15em]">
                                <tr>
                                    <th className="px-6 py-6 text-left text-[10px] font-black text-gray-400">Unique ID</th>
                                    <th className="px-6 py-6 text-left text-[10px] font-black text-gray-400">User Identity</th>
                                    <th className="px-6 py-6 text-left text-[10px] font-black text-gray-400">Contact Email</th>
                                    <th className="px-6 py-6 text-left text-[10px] font-black text-gray-400">Privileges</th>
                                    <th className="px-6 py-6 text-right text-[10px] font-black text-gray-400">Modifications</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-100">
                                {users.map((userData) => (
                                    <tr key={userData._id} className="hover:bg-purple-50/30 transition-colors">
                                        <td className="px-6 py-6 whitespace-nowrap text-[11px] font-bold text-gray-400 font-mono italic">
                                            #{userData._id.substring(userData._id.length - 8)}
                                        </td>
                                        <td className="px-6 py-6 whitespace-nowrap">
                                            <div className="text-sm font-black text-gray-900 uppercase tracking-tight">{userData.name}</div>
                                        </td>
                                        <td className="px-6 py-6 whitespace-nowrap">
                                            <a href={`mailto:${userData.email}`} className="inline-flex items-center text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors lowercase">
                                                <FaEnvelope className="mr-2 opacity-50" /> {userData.email}
                                            </a>
                                        </td>
                                        <td className="px-6 py-6 whitespace-nowrap">
                                            {userData.isAdmin ? (
                                                <span className="flex items-center text-green-600 font-black text-[10px] uppercase tracking-widest">
                                                    <FaCheck className="mr-1" /> Administrator
                                                </span>
                                            ) : (
                                                <span className="flex items-center text-gray-400 font-bold text-[10px] uppercase tracking-widest">
                                                    <FaTimes className="mr-1" /> Regular User
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-6 whitespace-nowrap text-right text-xs font-bold">
                                            <button
                                                onClick={() => deleteHandler(userData._id)}
                                                className="inline-flex items-center px-4 py-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all uppercase tracking-widest active:scale-95"
                                            >
                                                <FaTrash className="mr-2" /> Revoke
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

export default UserList;
