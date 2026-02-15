import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

// Create a context for authentication state
const AuthContext = createContext();

/**
 * AuthProvider component that wraps the app and provides authentication state/functions
 */
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Current logged-in user data
    const [loading, setLoading] = useState(true); // Loading state for initial session check

    // On mount, check if user info exists in localStorage (persistent session)
    useEffect(() => {
        const storedUser = localStorage.getItem('userInfo');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    /**
     * Log in a user with email and password
     */
    const login = async (email, password) => {
        try {
            const { data } = await axios.post('/api/users/login', { email, password });
            setUser(data);
            localStorage.setItem('userInfo', JSON.stringify(data)); // Persist session
            return data;
        } catch (error) {
            // Re-throw formatted error message
            throw error.response && error.response.data.message
                ? error.response.data.message
                : error.message;
        }
    };

    /**
     * Register a new user
     */
    const register = async (name, email, password) => {
        try {
            const { data } = await axios.post('/api/users', { name, email, password });
            setUser(data);
            localStorage.setItem('userInfo', JSON.stringify(data));
            return data;
        } catch (error) {
            throw error.response && error.response.data.message
                ? error.response.data.message
                : error.message;
        }
    };

    /**
     * Log out the current user and clear session data
     */
    const logout = () => {
        setUser(null);
        localStorage.removeItem('userInfo');
    };

    /**
     * Update the profile of the currently logged-in user
     */
    const updateProfile = async (userDate) => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`, // Pass JWT for authentication
                },
            };
            const { data } = await axios.put('/api/users/profile', userDate, config);
            setUser(data);
            localStorage.setItem('userInfo', JSON.stringify(data));
            return data;
        } catch (error) {
            throw error.response && error.response.data.message
                ? error.response.data.message
                : error.message;
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, register, loading, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
