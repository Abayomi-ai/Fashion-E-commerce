import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Shipping from './pages/Shipping';
import Payment from './pages/Payment';
import PlaceOrder from './pages/PlaceOrder';
import Order from './pages/Order';
import AdminDashboard from './pages/AdminDashboard';
import ProductList from './pages/ProductList';
import ProductEdit from './pages/ProductEdit';
import OrderList from './pages/OrderList';
import UserList from './pages/UserList';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ReturnsExchanges from './pages/ReturnsExchanges';
import ChatAssistant from './components/ChatAssistant';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

/**
 * Main Application Component
 * Sets up routing, global state providers, and the primary layout structure.
 */
function App() {
    return (
        <Router>
            {/* Context Provider for Authentication (User Login/Profile) */}
            <AuthProvider>
                {/* Context Provider for Shopping Cart functionality */}
                <CartProvider>
                    <div className="flex flex-col min-h-screen">
                        {/* Persistent Header Navigation */}
                        <Navbar />

                        {/* Main Content Area - Dynamic based on Route */}
                        <main className="flex-grow">
                            <Routes>
                                {/* Public Routes */}
                                <Route path="/" element={<HomePage />} />
                                <Route path="/shop" element={<Shop />} />
                                <Route path="/search/:keyword" element={<Shop />} />
                                <Route path="/product/:id" element={<ProductDetails />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/register" element={<Register />} />
                                <Route path="/profile" element={<Profile />} />
                                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                                <Route path="/returns-exchanges" element={<ReturnsExchanges />} />

                                {/* Checkout Process Routes */}
                                <Route path="/shipping" element={<Shipping />} />
                                <Route path="/payment" element={<Payment />} />
                                <Route path="/placeorder" element={<PlaceOrder />} />
                                <Route path="/order/:id" element={<Order />} />

                                {/* Recovery Routes */}
                                <Route path="/forgot-password" element={<ForgotPassword />} />
                                <Route path="/resetpassword/:token" element={<ResetPassword />} />

                                {/* Administrator Console Routes */}
                                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                                <Route path="/admin/productlist" element={<ProductList />} />
                                <Route path="/admin/product/:id/edit" element={<ProductEdit />} />
                                <Route path="/admin/orderlist" element={<OrderList />} />
                                <Route path="/admin/userlist" element={<UserList />} />
                            </Routes>
                        </main>

                        {/* Persistent Footer */}
                        <Footer />

                        {/* Global AI Assistant */}
                        <ChatAssistant />
                    </div>
                </CartProvider>
            </AuthProvider>
        </Router>
    );
}

export default App;
