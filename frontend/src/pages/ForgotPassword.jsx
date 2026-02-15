import React, { useState } from 'react';
import axios from 'axios';

/**
 * ForgotPassword Component
 * Allows users to request a password reset link by providing their registered email address.
 */
const ForgotPassword = () => {
    // Form and UI feedback state
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState(''); // Success message (e.g., "Check your email")
    const [error, setError] = useState(''); // Error feedback
    const [loading, setLoading] = useState(false); // Indicates outbound network request

    /**
     * Handles reset request form submission
     */
    const submitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setError('');

        try {
            // Outbound API call to trigger server-side reset logic (token generation + email sending)
            const { data } = await axios.post('/api/users/forgotpassword', { email });
            setMessage(data.message || 'If an account exists for this email, you will receive a reset link shortly.');
        } catch (err) {
            // Handles cases like invalid email format or unavailable service
            setError(err.response?.data?.message || 'Failed to process request. Please try again later.');
        }
        setLoading(false);
    };

    return (
        <div className="min-h-full flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gray-50">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Forgot Password?</h2>
                <p className="mt-2 text-center text-sm text-gray-600 font-medium">
                    No worries! Just enter your email below and we'll send you recovery instructions.
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
                    {/* Error Feedback */}
                    {error && (
                        <div className="mb-4 bg-red-50 border-l-4 border-red-400 p-4">
                            <p className="text-red-700 text-sm font-medium">{error}</p>
                        </div>
                    )}
                    {/* Success Feedback */}
                    {message && (
                        <div className="mb-4 bg-green-50 border-l-4 border-green-400 p-4">
                            <p className="text-green-700 text-sm font-medium">{message}</p>
                        </div>
                    )}

                    <form className="space-y-6" onSubmit={submitHandler}>
                        <div>
                            <label htmlFor="email" className="block text-sm font-bold text-gray-700 uppercase tracking-wide">
                                Email Address
                            </label>
                            <div className="mt-1">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-black focus:border-black sm:text-sm"
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-bold text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:bg-gray-400 transition-all font-bold uppercase tracking-widest"
                            >
                                {loading ? 'Sending Request...' : 'Send Recovery Link'}
                            </button>
                        </div>

                        <div className="text-center mt-4">
                            <a href="/login" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">Back to Login</a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
