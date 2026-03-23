import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Button from '../../components/Button';
import { CheckCircle, ShieldCheck } from 'lucide-react';

const Checkout = () => {
    const { cart, getCartTotal, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [orderComplete, setOrderComplete] = useState(false);
    const [orderId, setOrderId] = useState('');
    const navigate = useNavigate();

    const total = getCartTotal();

    // Load Razorpay script dynamically if you prefer, but it's in index.html for this project
    const initializeRazorpay = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async () => {
        if (cart.length === 0) return;

        setLoading(true);

        try {
            // 1. Create order on backend (which calls Razorpay API)
            const { data: orderData } = await axios.post('http://localhost:5000/api/payment/create-order', {
                amount: total
            });

            if (!orderData.success) {
                toast.error('Failed to initialize payment');
                setLoading(false);
                return;
            }

            // 2. Setup Razorpay options
            const options = {
                key: 'rzp_test_MOCK_KEY_ID', // Replaced with env in production
                amount: orderData.order.amount,
                currency: orderData.order.currency,
                name: 'Premium Fit',
                description: 'Premium Nutrition & Supplements',
                order_id: orderData.order.id,
                handler: async function (response) {
                    try {
                        // 3. Verify Payment
                        const verifyData = await axios.post('http://localhost:5000/api/payment/verify', {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature
                        });

                        if (verifyData.data.success) {
                            // 4. Save Final Order
                            const orderPayload = {
                                orderId: response.razorpay_order_id,
                                orderItems: cart.map(item => ({
                                    productId: item._id,
                                    name: item.name,
                                    quantity: item.quantity,
                                    price: item.price
                                })),
                                totalAmount: total,
                                paymentStatus: 'Completed'
                            };

                            await axios.post('http://localhost:5000/api/orders', orderPayload);

                            setOrderId(response.razorpay_order_id);
                            setOrderComplete(true);
                            clearCart();
                            toast.success('Payment Successful!');
                        }
                    } catch (err) {
                        toast.error('Payment verification failed');
                    }
                },
                prefill: {
                    name: 'Premium Customer',
                    email: 'customer@example.com',
                    contact: '9999999999'
                },
                theme: {
                    color: '#D32F2F'
                }
            };

            // Ensure window.Razorpay exists (loaded via index.html)
            if (window.Razorpay) {
                const paymentObject = new window.Razorpay(options);
                paymentObject.open();
            } else {
                // Fallback if Razorpay doesn't load
                toast.error('Razorpay SDK failed to load. Please mock payment.');

                // MOCK PAYMENT FOR DEVELOPMENT WITHOUT KEYS
                setTimeout(async () => {
                    const mockOrderId = `mock_order_${Date.now()}`;
                    await axios.post('http://localhost:5000/api/orders', {
                        orderId: mockOrderId,
                        orderItems: cart.map(item => ({
                            productId: item._id,
                            name: item.name,
                            quantity: item.quantity,
                            price: item.price
                        })),
                        totalAmount: total,
                        paymentStatus: 'Completed'
                    });
                    setOrderId(mockOrderId);
                    setOrderComplete(true);
                    clearCart();
                    toast.success('Mock Payment Successful!');
                }, 1500);
            }

        } catch (error) {
            toast.error('Failed to process payment');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (orderComplete) {
        return (
            <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[70vh]">
                <div className="bg-premium-darkgray p-10 rounded-2xl border border-gray-800 text-center w-full max-w-md shadow-2xl">
                    <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold text-white mb-2">Order Confirmed!</h2>
                    <p className="text-gray-400 mb-6">Thank you for your premium purchase.</p>
                    <div className="bg-black/50 p-4 rounded-lg border border-gray-700 mb-8 text-left">
                        <p className="text-sm text-gray-500 mb-1">Order ID:</p>
                        <p className="font-mono text-white text-sm break-all">{orderId}</p>
                    </div>
                    <Button variant="outline" onClick={() => navigate('/')} className="w-full">
                        Continue Shopping
                    </Button>
                </div>
            </div>
        );
    }

    if (cart.length === 0) {
        navigate('/cart');
        return null;
    }

    // Generate UPI URI format for the QR code
    const upiId = 'premiummerchant@upi';
    const payeeName = 'Premium Fit';
    const qrData = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${total}&cu=INR`;

    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl">
            <h1 className="text-3xl font-bold text-white mb-8 border-l-4 border-premium-red pl-4">Checkout</h1>

            <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2 space-y-6">
                    <div className="bg-premium-darkgray p-6 rounded-xl border border-gray-800">
                        <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>
                        <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2">
                            {cart.map((item) => (
                                <div key={item._id} className="flex justify-between items-center text-sm border-b border-gray-800 pb-2">
                                    <div className="flex items-center gap-3">
                                        <span className="text-white bg-gray-800 px-2 rounded font-bold">{item.quantity}x</span>
                                        <span className="text-gray-300">{item.name}</span>
                                    </div>
                                    <span className="text-white font-medium">₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-gray-700 pt-4 flex justify-between items-center">
                            <span className="text-lg text-gray-400">Total Amount</span>
                            <span className="text-2xl font-bold text-premium-red">₹{total}</span>
                        </div>
                    </div>

                    <div className="bg-premium-darkgray p-6 rounded-xl border border-gray-800 flex items-start gap-4">
                        <ShieldCheck className="w-8 h-8 text-green-500 shrink-0" />
                        <div>
                            <h3 className="text-white font-bold mb-1">Secure Checkout</h3>
                            <p className="text-xs text-gray-400">Your payment information is processed securely. We never store your credit card details or have access to your credit card information.</p>
                        </div>
                    </div>
                </div>

                <div className="md:w-1/2">
                    <div className="bg-premium-darkgray p-8 rounded-xl border border-gray-800 shadow-2xl text-center h-full flex flex-col justify-center items-center">
                        <h2 className="text-xl font-bold text-white mb-2">Scan to Pay</h2>
                        <p className="text-sm text-gray-400 mb-8">Pay securely via any UPI app</p>

                        <div className="bg-white p-4 rounded-xl shadow-[0_0_30px_rgba(255,255,255,0.1)] mb-8">
                            <QRCodeSVG
                                value={qrData}
                                size={200}
                                bgColor={"#ffffff"}
                                fgColor={"#000000"}
                                level={"H"}
                                includeMargin={false}
                            />
                        </div>

                        <div className="w-full flex items-center gap-4 mb-8">
                            <div className="h-px bg-gray-700 flex-grow"></div>
                            <span className="text-gray-500 text-sm font-medium uppercase tracking-widest">Or</span>
                            <div className="h-px bg-gray-700 flex-grow"></div>
                        </div>

                        <Button
                            variant="primary"
                            className="w-full py-4 text-lg animate-pulse hover:animate-none"
                            onClick={handlePayment}
                            disabled={loading}
                        >
                            {loading ? 'Processing...' : `Pay ₹${total} Now`}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
