import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaTimes, FaCheck, FaEye, FaCheckCircle, FaUser, FaCalendar, FaDollarSign, FaClock, FaTruck } from 'react-icons/fa';
import AuthContext from '../context/AuthContext';

/**
 * OrderList Component (Admin)
 * Provides a specialized dashboard for store administrators to monitor all customer orders.
 * Includes functionality to verify manual bank transfer payments and trigger shipping notifications.
 */
const OrderList = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    // State management
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // UI state for verification modal
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [rejectionReason, setRejectionReason] = useState('');
    const [customEstimate, setCustomEstimate] = useState('');
    const [showEstimateModal, setShowEstimateModal] = useState(false);

    // Permission Guard: Only admins allowed
    useEffect(() => {
        if (!user || !user.isAdmin) {
            navigate('/login');
        } else {
            fetchOrders();
        }
    }, [user, navigate]);

    /**
     * Fetches the global list of orders from the backend
     */
    const fetchOrders = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get('/api/orders', config);
            setOrders(data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load orders. Please check your connection.');
            setLoading(false);
        }
    };

    /**
     * Admin action to manually confirm a payment (usually after checking the bank statement)
     */
    const handleVerifyPayment = async (orderId) => {
        if (window.confirm('Are you sure you want to verify this payment? This will notify the customer.')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                // API call to update order to 'isPaid: true' and trigger email
                await axios.put(`/api/orders/${orderId}/verify-payment`, {
                    estimatedDelivery: customEstimate
                }, config);
                alert('Payment verified! Email sent to customer.');
                fetchOrders(); // Refresh table state
                setShowModal(false);
                setCustomEstimate('');
            } catch (err) {
                alert('Verification error: ' + (err.response?.data?.message || err.message));
            }
        }
    };

    /**
     * Admin action to update order tracking status
     */
    const handleUpdateStatus = async (orderId, endpoint) => {
        if (window.confirm(`Are you sure you want to mark this order as ${endpoint === 'ship' ? 'SHIPPED' : 'DELIVERED'}?`)) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                await axios.put(`/api/orders/${orderId}/${endpoint}`, {}, config);
                alert(`Order marked as ${endpoint === 'ship' ? 'Shipped' : 'Delivered'}!`);
                fetchOrders();
            } catch (err) {
                alert('Status update error: ' + (err.response?.data?.message || err.message));
            }
        }
    };

    /**
     * Admin action to update delivery estimate independently
     */
    const handleUpdateEstimate = async (orderId) => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.put(`/api/orders/${orderId}/estimate`, {
                estimatedDelivery: customEstimate
            }, config);
            alert('Delivery estimate updated!');
            fetchOrders();
            setShowEstimateModal(false);
            setCustomEstimate('');
        } catch (err) {
            alert('Update error: ' + (err.response?.data?.message || err.message));
        }
    };

    /**
     * Admin action to reject a manual payment proof
     */
    const handleRejectPayment = async (orderId) => {
        if (!rejectionReason) {
            alert('Please provide a reason for rejection.');
            return;
        }

        if (window.confirm('Are you sure you want to reject this payment? The customer will be allowed to re-upload.')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                await axios.put(`/api/orders/${orderId}/reject-payment`, { reason: rejectionReason }, config);
                alert('Payment rejected. Notification sent to customer.');
                fetchOrders();
                setShowModal(false);
                setRejectionReason('');
            } catch (err) {
                alert('Rejection error: ' + (err.response?.data?.message || err.message));
            }
        }
    };

    /**
     * UI Helper: Open verification modal with selected order details
     */
    const viewPaymentScreenshot = (order) => {
        setSelectedOrder(order);
        setShowModal(true);
    };

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-10 border-b-2 border-gray-100 pb-6">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight uppercase">Order Management</h1>
                <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                    Control Center
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div></div>
            ) : error ? (
                <div className="bg-red-50 text-red-700 p-4 rounded-lg border border-red-100 font-medium">{error}</div>
            ) : (
                <div className="flex flex-col">
                    <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                        <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
                            <div className="shadow-xl overflow-hidden border border-gray-100 rounded-xl">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">ID (Partial)</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Customer</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Date</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Total</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Method</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Status</th>
                                            <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-widest">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-100">
                                        {orders.map((order) => (
                                            <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-400">
                                                    #{order._id.substring(order._id.length - 8)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                    <div className="flex items-center">
                                                        <FaUser className="mr-2 text-gray-300" /> {order.user?.name || 'Deleted User'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-medium">
                                                    <div className="flex items-center">
                                                        <FaCalendar className="mr-2 text-gray-300" /> {order.createdAt.substring(0, 10)}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-indigo-600">
                                                    ${order.totalPrice.toFixed(2)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                    <span className={`px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-tighter ${order.paymentMethod === 'BankTransfer' ? 'bg-blue-50 text-blue-700' :
                                                        order.paymentMethod === 'CashOnDelivery' ? 'bg-yellow-50 text-yellow-700' :
                                                            'bg-purple-50 text-purple-700'
                                                        }`}>
                                                        {order.paymentMethod}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                    <div className="space-y-1">
                                                        {order.isPaid ? (
                                                            <span className="flex items-center text-green-600 font-bold text-[10px] uppercase">
                                                                <FaCheckCircle className="mr-1" /> Paid
                                                            </span>
                                                        ) : (
                                                            <span className="flex items-center text-red-500 font-bold text-[10px] uppercase">
                                                                <FaTimes className="mr-1" /> Unpaid
                                                            </span>
                                                        )}
                                                        {order.shippingStatus === 'Pending' && (
                                                            <div className="flex flex-col gap-1">
                                                                <span className="flex items-center text-gray-400 font-bold text-[10px] uppercase">
                                                                    <FaClock className="mr-1" /> Pending
                                                                </span>
                                                                {order.paymentScreenshot && !order.isPaid && (
                                                                    <span className="text-[9px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-black uppercase text-center">
                                                                        Action Required: Verify Payment
                                                                    </span>
                                                                )}
                                                            </div>
                                                        )}
                                                        {order.shippingStatus === 'Processing' && (
                                                            <div className="flex flex-col gap-1">
                                                                <span className="flex items-center text-yellow-600 font-bold text-[10px] uppercase">
                                                                    <FaClock className="mr-1" /> Ready to Ship
                                                                </span>
                                                                {order.estimatedDelivery && (
                                                                    <span className="text-[9px] text-gray-400 font-medium italic">
                                                                        Estimate: {order.estimatedDelivery}
                                                                    </span>
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold space-y-2">
                                                    <div className="flex flex-col items-end gap-2">
                                                        <Link to={`/order/${order._id}`} className="text-gray-400 hover:text-black transition-colors uppercase text-[11px] tracking-widest border-b border-transparent hover:border-black pb-1">
                                                            View Details
                                                        </Link>

                                                        {order.paymentMethod === 'BankTransfer' && order.paymentScreenshot && !order.isPaid && (
                                                            <button
                                                                onClick={() => viewPaymentScreenshot(order)}
                                                                className="text-white bg-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-700 shadow-md transition-all uppercase text-[10px] font-black tracking-widest flex items-center"
                                                            >
                                                                <FaEye className="mr-2" /> Verify Proof
                                                            </button>
                                                        )}

                                                        {order.shippingStatus === 'Processing' && (
                                                            <>
                                                                <button
                                                                    onClick={() => handleUpdateStatus(order._id, 'ship')}
                                                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all flex items-center"
                                                                >
                                                                    <FaTruck className="mr-2" /> Mark as Shipped
                                                                </button>
                                                                <button
                                                                    onClick={() => {
                                                                        setSelectedOrder(order);
                                                                        setCustomEstimate(order.estimatedDelivery || '');
                                                                        setShowEstimateModal(true);
                                                                    }}
                                                                    className="text-indigo-600 border border-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-all uppercase text-[9px] font-black tracking-widest flex items-center"
                                                                >
                                                                    <FaCalendar className="mr-2" /> Update Estimate
                                                                </button>
                                                            </>
                                                        )}

                                                        {order.shippingStatus === 'Shipped' && (
                                                            <button
                                                                onClick={() => handleUpdateStatus(order._id, 'deliver')}
                                                                className="bg-black text-white px-4 py-2 rounded-lg shadow-md text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center"
                                                            >
                                                                <FaTruck className="mr-2" /> Mark as Delivered
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Verification Modal for Proof of Payment Receipts */}
            {showModal && selectedOrder && (
                <div className="fixed z-50 inset-0 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                        {/* Backdrop */}
                        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity" onClick={() => setShowModal(false)}></div>

                        {/* Modal Container */}
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div className="inline-block align-middle bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full p-8 border border-gray-100">
                            <div>
                                <h3 className="text-xl font-extrabold text-gray-900 uppercase tracking-tight border-b pb-4 mb-6">
                                    Validate Transfer - Order #{selectedOrder._id.substring(selectedOrder._id.length - 8)}
                                </h3>

                                <div className="grid grid-cols-2 gap-6 mb-8">
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Customer</p>
                                        <p className="text-sm font-bold text-gray-900 italic">{selectedOrder.user?.name}</p>
                                        <p className="text-xs text-indigo-600 font-medium">{selectedOrder.user?.email}</p>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Expected Amount</p>
                                        <p className="text-lg font-black text-indigo-600">${selectedOrder.totalPrice.toFixed(2)}</p>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Customer Submission</p>
                                    <div className="bg-gray-100 rounded-xl overflow-hidden border-4 border-gray-50 shadow-inner">
                                        <img
                                            src={`http://localhost:5000/${selectedOrder.paymentScreenshot.replace(/\\/g, '/')}`}
                                            alt="Receipt Proof"
                                            className="w-full h-auto max-h-96 object-contain"
                                        />
                                    </div>
                                </div>

                                <div className="mt-8 grid grid-cols-1 gap-4">
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Estimated Delivery Quote</p>
                                        <input
                                            type="text"
                                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none mb-4"
                                            placeholder="e.g. 'in 12 days' or 'by next Friday'..."
                                            value={customEstimate}
                                            onChange={(e) => setCustomEstimate(e.target.value)}
                                        />
                                    </div>

                                    <div>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Rejection Reason (Internal & Notification)</p>
                                        <textarea
                                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-red-500 focus:outline-none"
                                            rows="3"
                                            placeholder="Explain why this proof is being rejected (e.g., 'Screenshot is blurry')..."
                                            value={rejectionReason}
                                            onChange={(e) => setRejectionReason(e.target.value)}
                                        ></textarea>
                                    </div>

                                    <div className="flex flex-col sm:flex-row-reverse gap-3">
                                        <button
                                            type="button"
                                            onClick={() => handleVerifyPayment(selectedOrder._id)}
                                            className="w-full inline-flex justify-center items-center rounded-lg shadow-lg px-6 py-4 bg-green-600 text-[13px] font-extrabold text-white hover:bg-green-700 transition-all uppercase tracking-widest"
                                        >
                                            <FaCheckCircle className="mr-2" />
                                            Approve Payment
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleRejectPayment(selectedOrder._id)}
                                            className="w-full inline-flex justify-center items-center rounded-lg shadow-lg px-6 py-4 bg-red-600 text-[13px] font-extrabold text-white hover:bg-red-700 transition-all uppercase tracking-widest"
                                        >
                                            <FaTimes className="mr-2" />
                                            Reject Proof
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShowModal(false);
                                                setRejectionReason('');
                                                setCustomEstimate('');
                                            }}
                                            className="w-full inline-flex justify-center items-center rounded-lg border border-gray-200 px-6 py-4 bg-white text-[13px] font-bold text-gray-600 hover:bg-gray-50 transition-all uppercase tracking-widest"
                                        >
                                            Close Preview
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal for Updating Delivery Estimate independently */}
            {showEstimateModal && selectedOrder && (
                <div className="fixed z-50 inset-0 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity" onClick={() => setShowEstimateModal(false)}></div>
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div className="inline-block align-middle bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full p-8 border border-gray-100">
                            <h3 className="text-xl font-extrabold text-gray-900 uppercase tracking-tight border-b pb-4 mb-6 flex items-center">
                                <FaCalendar className="mr-3 text-indigo-600" /> Set Delivery Timeline
                            </h3>
                            <p className="text-sm text-gray-500 mb-6">
                                Provide a custom delivery window for Order <strong>#{selectedOrder._id.substring(selectedOrder._id.length - 8)}</strong>.
                                The customer will see this on their tracking page.
                            </p>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 block">Timeline Quote</label>
                                    <input
                                        type="text"
                                        className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                                        placeholder="e.g. 'in 12 days' or 'by next Monday'..."
                                        value={customEstimate}
                                        onChange={(e) => setCustomEstimate(e.target.value)}
                                    />
                                </div>
                                <div className="pt-4 flex flex-col gap-3">
                                    <button
                                        type="button"
                                        onClick={() => handleUpdateEstimate(selectedOrder._id)}
                                        className="w-full bg-indigo-600 text-white font-black py-4 rounded-xl shadow-lg hover:bg-indigo-700 transition-all uppercase tracking-widest text-xs"
                                    >
                                        Update Delivery Quote
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowEstimateModal(false)}
                                        className="w-full text-gray-400 font-bold py-2 hover:text-gray-600 transition-all uppercase tracking-widest text-[10px]"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrderList;
