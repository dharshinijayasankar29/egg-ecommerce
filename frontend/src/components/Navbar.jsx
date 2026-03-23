import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User } from 'lucide-react';

const Navbar = ({ cartCount = 0 }) => {
    return (
        <nav className="bg-premium-darkgray border-b border-gray-800 sticky top-0 z-50 transition-all duration-300 h-16 flex items-center shadow-lg">
            <div className="container mx-auto px-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold tracking-tighter hover:scale-105 transition-transform duration-300">
                    <span className="text-white">Premium</span>
                    <span className="text-premium-red">Fit</span>
                </Link>

                <div className="flex items-center space-x-6">
                    <Link to="/" className="text-gray-300 hover:text-premium-red transition-colors duration-200 font-medium">Home</Link>
                    <Link to="/products" className="text-gray-300 hover:text-premium-red transition-colors duration-200 font-medium">Shop</Link>

                    <Link to="/cart" className="relative group">
                        <ShoppingCart className="w-6 h-6 text-gray-300 group-hover:text-premium-red transition-colors duration-200" />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-premium-red text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse shadow-[0_0_10px_rgba(211,47,47,0.7)]">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    <Link to="/admin/login" className="text-gray-300 hover:text-premium-red transition-colors duration-200">
                        <User className="w-6 h-6" />
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
