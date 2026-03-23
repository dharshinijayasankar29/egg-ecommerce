import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Button from '../../components/Button';

const Cart = () => {
    const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart();
    const navigate = useNavigate();

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[70vh]">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-premium-darkgray p-10 rounded-2xl border border-gray-800 text-center w-full max-w-md shadow-2xl"
                >
                    <div className="w-20 h-20 bg-black/50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-500">
                        <ShoppingBag className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Your Cart is Empty</h2>
                    <p className="text-gray-400 mb-8">Looks like you haven't made your choice yet.</p>
                    <Button variant="primary" onClick={() => navigate('/')} className="w-full">
                        Start Shopping
                    </Button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-white mb-8 border-l-4 border-premium-red pl-4">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-2/3 space-y-4">
                    {cart.map((item) => (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            key={item._id}
                            className="bg-premium-darkgray flex flex-col sm:flex-row items-center gap-6 p-4 rounded-xl border border-gray-800 shadow-lg hover:border-gray-700 transition-colors"
                        >
                            <img
                                src={item.image || 'https://via.placeholder.com/150'}
                                alt={item.name}
                                className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg bg-black"
                            />

                            <div className="flex-grow text-center sm:text-left">
                                <h3 className="text-xl font-bold text-white mb-1">{item.name}</h3>
                                <p className="text-gray-400 text-sm mb-3 text-premium-red font-medium">{item.category}</p>
                                <div className="text-lg font-bold text-white">₹{item.price * item.quantity}</div>
                            </div>

                            <div className="flex flex-col sm:flex-row items-center gap-6">
                                <div className="flex items-center bg-black rounded-lg border border-gray-700 p-1">
                                    <button
                                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors"
                                    >
                                        -
                                    </button>
                                    <span className="w-10 text-center text-white font-medium">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors"
                                    >
                                        +
                                    </button>
                                </div>

                                <button
                                    onClick={() => removeFromCart(item._id)}
                                    className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                                    title="Remove Item"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="lg:w-1/3">
                    <div className="bg-premium-darkgray p-6 rounded-xl border border-gray-800 sticky top-24 shadow-2xl">
                        <h2 className="text-xl font-bold text-white mb-6 pb-4 border-b border-gray-700">Order Summary</h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-gray-400">
                                <span>Subtotal ({cart.length} items)</span>
                                <span className="text-white">₹{getCartTotal()}</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>Shipping</span>
                                <span className="text-white">Free</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>Tax</span>
                                <span className="text-white">Included</span>
                            </div>
                        </div>

                        <div className="border-t border-gray-700 pt-4 mb-8">
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-bold text-white">Total</span>
                                <span className="text-2xl font-bold text-premium-red">₹{getCartTotal()}</span>
                            </div>
                        </div>

                        <Button
                            variant="primary"
                            className="w-full flex items-center justify-center gap-2 py-3 text-lg"
                            onClick={() => navigate('/checkout')}
                        >
                            Proceed to Checkout <ArrowRight className="w-5 h-5" />
                        </Button>

                        <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-2">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path></svg>
                            Secure Checkout
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
