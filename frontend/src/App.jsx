import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import toast, { Toaster } from 'react-hot-toast';

// Placeholder components for pages we're about to build
import Home from './pages/shop/Home';
import Cart from './pages/shop/Cart';
import Checkout from './pages/shop/Checkout';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';

// Custom wrapper to pass props to navbar
const Layout = ({ children }) => {
    const { getCartCount } = useCart();
    return (
        <div className="min-h-screen flex flex-col bg-premium-black text-premium-white font-sans">
            <Navbar cartCount={getCartCount()} />
            <main className="flex-grow">
                {children}
            </main>
            <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm mt-auto bg-[#0a0a0a]">
                <p>© {new Date().getFullYear()} Premium E-Commerce. All rights reserved.</p>
                <p className="mt-2 text-xs">Built with React + Tailwind + Express + MongoDB</p>
            </footer>
        </div>
    );
};

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
        return <Navigate to="/admin/login" replace />;
    }
    return children;
};

function App() {
    return (
        <CartProvider>
            <Router>
                <Layout>
                    <Routes>
                        {/* User Shop Routes */}
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<Home />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/checkout" element={<Checkout />} />

                        {/* Admin Routes */}
                        <Route path="/admin/login" element={<AdminLogin />} />
                        <Route
                            path="/admin/dashboard"
                            element={
                                <ProtectedRoute>
                                    <AdminDashboard />
                                </ProtectedRoute>
                            }
                        />

                        {/* 404 Route */}
                        <Route path="*" element={
                            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                                <h1 className="text-6xl font-bold text-premium-red mb-4">404</h1>
                                <p className="text-xl text-gray-400">Page not found</p>
                            </div>
                        } />
                    </Routes>
                </Layout>
            </Router>
            <Toaster
                position="bottom-right"
                toastOptions={{
                    style: {
                        background: '#1E1E1E',
                        color: '#fff',
                        border: '1px solid #333',
                    },
                    success: {
                        iconTheme: {
                            primary: '#D32F2F',
                            secondary: '#fff',
                        },
                    },
                }}
            />
        </CartProvider>
    );
}

export default App;
