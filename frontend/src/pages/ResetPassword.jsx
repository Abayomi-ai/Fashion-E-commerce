import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

/**
 * ResetPassword Component
 * Final step of the recovery flow where users set a new password.
 * Requires a valid token (extracted from URL) to authorize the change.
 */
const ResetPassword = () => {
    // Form and UI state
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState(''); // Success feedback
    const [error, setError] = useState(''); // Error feedback
    const [loading, setLoading] = useState(false);

    const { token } = useParams(); // Reset token from URL path
    const navigate = useNavigate();

    /**
     * Handles reset form submission
     */
    const submitHandler = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        // Client-side guard: password verification
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            // Server call to update password using the provided security token
            await axios.post(`/api/users/resetpassword/${token}`, { password });
            setMessage('Password successfully reset! Redirecting to login...');

            // UX: Delay redirect so user can read the success message
            setTimeout(() => navigate('/login'), 2500);
        } catch (err) {
            // Handles expired tokens or server-side validation issues
            setError(err.response?.data?.message || 'The reset link is invalid or has expired.');
        }
        setLoading(false);
    };

    return (
        <div className="min-h-full flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gray-50">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 uppercase tracking-tight">Set New Password</h2>
                <p className="mt-2 text-center text-sm text-gray-600 font-medium">
                    Please choose a secure password for your account.
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
                    {/* UI Feedback */}
                    {error && (
                        <div className="mb-4 bg-red-50 border-l-4 border-red-400 p-4">
                            <p className="text-red-700 text-sm font-medium text-center">{error}</p>
                        </div>
                    )}
                    {message && (
                        <div className="mb-4 bg-green-50 border-l-4 border-green-400 p-4">
                            <p className="text-green-700 text-sm font-medium text-center">{message}</p>
                        </div>
                    )}

                    <form className="space-y-6" onSubmit={submitHandler}>
                        <div>
                            <label htmlFor="password" className="block text-sm font-bold text-gray-700 uppercase tracking-wide">
                                New Password
                            </label>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-black focus:border-black sm:text-sm"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-bold text-gray-700 uppercase tracking-wide">
                                Confirm New Password
                            </label>
                            <div className="mt-1">
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-black focus:border-black sm:text-sm"
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-bold text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:bg-gray-400 transition-all uppercase tracking-widest"
                            >
                                {loading ? 'Updating Password...' : 'Reset Password'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
