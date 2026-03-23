import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import Card from '../../components/Card';
import { useCart } from '../../context/CartContext';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/products');
                setProducts(data);
            } catch (error) {
                console.error('Failed to fetch products', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const categories = ['All', 'Protein Shakes', 'Nuts', 'Eggs'];

    const filteredProducts = filter === 'All'
        ? products
        : products.filter(p => p.category === filter);

    // Skeleton Loader Component
    const SkeletonCard = () => (
        <div className="card flex flex-col h-full bg-premium-darkgray rounded-xl overflow-hidden shadow-2xl border border-gray-800 animate-pulse">
            <div className="h-48 w-full bg-gray-800"></div>
            <div className="p-5 flex flex-col flex-grow">
                <div className="h-6 bg-gray-700 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-700 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-700 rounded w-5/6 mb-4"></div>
                <div className="mt-auto flex justify-between items-center">
                    <div className="h-8 bg-gray-700 rounded w-1/4"></div>
                    <div className="h-10 bg-gray-700 rounded w-1/3"></div>
                </div>
            </div>
        </div>
    );

    return (
        <div>
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-premium-red/20 to-black/90 z-0"></div>
                <div
                    className="absolute inset-0 z-0 opacity-30 bg-cover bg-center"
                    style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80)' }}
                ></div>

                <div className="container mx-auto px-4 z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight"
                    >
                        Fuel Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-premium-red to-red-500">Body.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto"
                    >
                        Premium nutrition, freshly sourced nuts, and customizable egg deliveries.
                    </motion.p>
                </div>
            </section>

            {/* Main Content */}
            <section className="container mx-auto px-4 py-16">
                <div className="flex flex-col md:flex-row justify-between items-center mb-12">
                    <h2 className="text-3xl font-bold text-white mb-6 md:mb-0 border-l-4 border-premium-red pl-4">
                        Our Products
                    </h2>

                    <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setFilter(category)}
                                className={`px-5 py-2 rounded-full font-medium whitespace-nowrap transition-all duration-300 ${filter === category
                                        ? 'bg-premium-red text-white shadow-[0_0_15px_rgba(211,47,47,0.5)]'
                                        : 'bg-premium-darkgray text-gray-400 hover:text-white border border-gray-700'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {loading ? (
                        Array(8).fill(0).map((_, i) => <SkeletonCard key={i} />)
                    ) : filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <Card
                                key={product._id}
                                {...product}
                                onAddToCart={(prod, qty) => addToCart(prod, qty)}
                            />
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center text-gray-500 text-xl">
                            No products found in this category.
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Home;
