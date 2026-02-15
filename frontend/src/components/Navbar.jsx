import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';

/**
 * Navbar Component
 * Handles navigation, search, and user-specific actions (Cart, Profile, Admin Dashboard).
 */
const Navbar = () => {
    const { user, logout } = useContext(AuthContext); // Access auth state and logout function
    const { cartItems } = useContext(CartContext); // Access cart items to show count
    const [isOpen, setIsOpen] = useState(false); // Mobile menu state
    const [keyword, setKeyword] = useState(''); // Search input state
    const navigate = useNavigate();

    /**
     * Handles the search form submission
     */
    const submitHandler = (e) => {
        e.preventDefault();
        if (keyword.trim()) {
            navigate(`/search/${keyword}`); // Redirect to search results
        } else {
            navigate('/');
        }
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Left Section: Logo and Desktop Navigation */}
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center">
                            <h1 className="text-2xl font-bold text-gray-900 tracking-tighter">Abdido</h1>
                        </Link>
                        <div className="hidden md:ml-6 md:flex md:space-x-8">
                            <Link to="/" className="text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-black text-sm font-medium">
                                Home
                            </Link>
                            <Link to="/shop" className="text-gray-500 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-black hover:text-gray-900 text-sm font-medium">
                                Shop
                            </Link>
                            {/* Categories Dropdown */}
                            <div className="relative group">
                                <button className="text-gray-500 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:text-gray-900 text-sm font-medium">
                                    Categories
                                </button>
                                <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                    <div className="py-1">
                                        <Link to="/shop?category=Men" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Men</Link>
                                        <Link to="/shop?category=Women" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Women</Link>
                                        <Link to="/shop?category=Shoes" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Shoes</Link>
                                        <Link to="/shop?category=Accessories" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Accessories</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Section: Search, Cart, and User Profile */}
                    <div className="flex items-center">
                        {/* Search Bar */}
                        <form onSubmit={submitHandler} className="hidden md:flex relative mx-4">
                            <input
                                type="text"
                                className="bg-gray-100 rounded-full pl-4 pr-10 py-1 focus:outline-none focus:ring-1 focus:ring-black"
                                placeholder="Search..."
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                            />
                            <button type="submit" className="absolute right-0 top-0 mt-1.5 mr-3 text-gray-500">
                                <FaSearch />
                            </button>
                        </form>

                        {/* Cart Link with Item Counter */}
                        <Link to="/cart" className="relative p-2 text-gray-500 hover:text-gray-900">
                            <FaShoppingCart className="h-6 w-6" />
                            {cartItems.length > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                                    {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                                </span>
                            )}
                        </Link>

                        {/* User Profile / Login Dropdown */}
                        {user ? (
                            <div className="ml-4 relative group">
                                <button className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-900">
                                    <FaUser className="h-5 w-5 mr-1" />
                                    {user.name}
                                </button>
                                <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                                    <div className="py-1">
                                        <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</Link>
                                        {/* Admin Linkage */}
                                        {user.isAdmin && (
                                            <>
                                                <div className="border-t border-gray-100 my-1"></div>
                                                <Link to="/admin/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-bold">Admin Dashboard</Link>
                                                <Link to="/admin/productlist" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Manage Products</Link>
                                                <Link to="/admin/orderlist" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 font-bold text-indigo-600">Manage Order Dashboard</Link>
                                                <Link to="/admin/userlist" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Manage Users</Link>
                                            </>
                                        )}
                                        <div className="border-t border-gray-100 my-1"></div>
                                        <button
                                            onClick={logout}
                                            className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                                        >
                                            Sign out
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <Link to="/login" className="ml-4 text-sm font-medium text-gray-500 hover:text-gray-900">
                                Sign in
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <div className="-mr-2 flex items-center md:hidden">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-black"
                            >
                                <span className="sr-only">Open main menu</span>
                                {isOpen ? <FaTimes className="block h-6 w-6" /> : <FaBars className="block h-6 w-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile menu Overlay */}
            {isOpen && (
                <div className="md:hidden">
                    <div className="pt-2 pb-3 space-y-1">
                        <Link to="/" className="block pl-3 pr-4 py-2 border-l-4 border-black text-base font-medium text-gray-900 bg-gray-50">Home</Link>
                        <Link to="/shop" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300">Shop</Link>
                        <Link to="/shop?category=Men" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300">Men</Link>
                        <Link to="/shop?category=Women" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300">Women</Link>
                        <Link to="/shop?category=Shoes" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300">Shoes</Link>

                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
