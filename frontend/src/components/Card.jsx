import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

const Card = ({ _id, name, price, image, description, category, onAddToCart }) => {
    const [quantity, setQuantity] = useState(1);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="card flex flex-col h-full bg-premium-darkgray rounded-xl overflow-hidden shadow-2xl border border-gray-800 hover:border-premium-red/50 group"
        >
            <div className="relative overflow-hidden h-48 w-full bg-black/40">
                <img
                    src={image || 'https://via.placeholder.com/300x200?text=No+Image'}
                    alt={name}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute top-2 right-2 bg-premium-red text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg backdrop-blur-sm">
                    {category}
                </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{name}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">{description}</p>

                {category === 'Eggs' && (
                    <div className="flex items-center gap-3 mb-4 bg-black/50 p-2 rounded-lg border border-gray-800">
                        <span className="text-gray-400 text-sm font-medium">Qty:</span>
                        <button
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="bg-gray-800 hover:bg-gray-700 text-white w-7 h-7 rounded flex items-center justify-center transition-colors"
                        >
                            -
                        </button>
                        <span className="text-white font-bold w-8 text-center">{quantity}</span>
                        <button
                            onClick={() => setQuantity(quantity + 1)}
                            className="bg-gray-800 hover:bg-gray-700 text-white w-7 h-7 rounded flex items-center justify-center transition-colors"
                        >
                            +
                        </button>
                    </div>
                )}

                <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl font-bold text-premium-red">
                        ₹{category === 'Eggs' ? price * quantity : price}
                    </span>
                    <Button variant="primary" onClick={() => onAddToCart({ _id, name, price, image, category }, category === 'Eggs' ? quantity : 1)} className="px-4 py-1.5 text-sm">
                        Add to Cart
                    </Button>
                </div>
            </div>
        </motion.div>
    );
};

export default Card;
