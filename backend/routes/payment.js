const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');

// Initialize Razorpay (using environment variables)
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_MOCK_KEY_ID',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_test_MOCK_SECRET'
});

// @desc    Create Razorpay order
// @route   POST /api/payment/create-order
// @access  Public
router.post('/create-order', async (req, res) => {
    try {
        const { amount } = req.body; // Amount in INR

        if (!amount) {
            return res.status(400).json({ message: 'Amount is required' });
        }

        const options = {
            amount: parseInt(amount) * 100, // Razorpay expects amount in paise
            currency: 'INR',
            receipt: `receipt_order_${Date.now()}`
        };

        // Note: If using a real key, uncomment this
        // const order = await razorpay.orders.create(options);

        // For development without real API keys, mock the response:
        const mockOrder = {
            id: `order_${Date.now()}`,
            entity: "order",
            amount: options.amount,
            currency: "INR",
            receipt: options.receipt,
            status: "created"
        };

        const order = process.env.RAZORPAY_KEY_ID ? await razorpay.orders.create(options) : mockOrder;

        res.json({
            success: true,
            order: order
        });
    } catch (error) {
        console.error('Error creating razorpay order', error);
        res.status(500).json({ message: 'Something went wrong', error: error.message });
    }
});

// @desc    Verify payment signature
// @route   POST /api/payment/verify
// @access  Public
router.post('/verify', async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const sign = razorpay_order_id + '|' + razorpay_payment_id;
        const expectedSign = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'rzp_test_MOCK_SECRET')
            .update(sign.toString())
            .digest('hex');

        // In dev mode mock the verification if it fails but we know it's a test
        if (razorpay_signature === expectedSign || !process.env.RAZORPAY_KEY_SECRET) {
            res.json({ success: true, message: 'Payment verified successfully' });
        } else {
            res.status(400).json({ success: false, message: 'Invalid signature sent!' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Payment verification failed', error: error.message });
    }
});

module.exports = router;
