import React, { useState, useContext, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

/**
 * Login Page Component
 * Handles user authentication through an email/password form.
 * Includes redirection logic for post-login workflows (e.g., returning to checkout).
 */
const Login = () => {
    // Form state
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const { login, user } = useContext(AuthContext); // Auth logic from context
    const location = useLocation();
    const navigate = useNavigate();

    // Parse 'redirect' query parameter if present
    const redirect = location.search ? location.search.split('=')[1] : '/';
    // Ensure redirect has leading slash for correct routing
    const redirectPath = redirect.startsWith('/') ? redirect : '/' + redirect;

    // Reactive effect: If user is already logged in, send them to the redirect path
    useEffect(() => {
        if (user) {
            navigate(redirectPath);
        }
    }, [navigate, user, redirectPath]);

    /**
     * Handles login form submission
     */
    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
        } catch (err) {
            // Set error message if login fails (e.g., invalid credentials)
            setError(err);
        }
    };

    return (
        <div className="min-h-full flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gray-50">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Welcome Back</h2>
                <p className="mt-2 text-center text-sm text-gray-600 font-medium">
                    New to our store?{' '}
                    <Link to={redirect ? `/register?redirect=${redirect}` : '/register'} className="font-bold text-indigo-600 hover:text-indigo-500">
                        Create an account
                    </Link>
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
                    {/* Error Feedback */}
                    {error && (
                        <div className="mb-4 bg-red-50 border-l-4 border-red-400 p-4">
                            <p className="text-red-700 text-sm text-center font-medium">{error}</p>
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
                            <label htmlFor="password" className="block text-sm font-bold text-gray-700 uppercase tracking-wide">
                                Password
                            </label>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-black focus:border-black sm:text-sm"
                                />
                            </div>
                            <div className="mt-2 flex justify-end">
                                <Link to="/forgot-password" size="sm" className="text-gray-500 hover:text-indigo-600 text-xs font-semibold">
                                    Forgot your password?
                                </Link>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-bold text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all"
                            >
                                Sign In
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
