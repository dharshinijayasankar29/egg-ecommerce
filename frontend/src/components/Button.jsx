import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyle = 'px-6 py-2 rounded-lg font-semibold transition-all duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-opacity-50';

    const variants = {
        primary: 'bg-premium-red text-white hover:bg-red-700 shadow-red-900/50 hover:shadow-red-500/50 focus:ring-premium-red',
        secondary: 'bg-premium-darkgray text-white hover:bg-gray-800 border border-gray-700 hover:border-gray-500 focus:ring-gray-500',
        outline: 'bg-transparent border-2 border-premium-red text-premium-red hover:bg-premium-red hover:text-white focus:ring-premium-red',
        danger: 'bg-red-600 text-white hover:bg-red-800 focus:ring-red-600',
    };

    return (
        <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};

export default Button;
