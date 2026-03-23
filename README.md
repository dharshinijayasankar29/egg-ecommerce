# Premium E-Commerce Platform

A premium retail platform for Protein Shakes, Nuts, and Eggs.

## Tech Stack
- Frontend: React (Vite), Tailwind CSS, Framer Motion
- Backend: Node.js, Express, MongoDB
- Payments: Razorpay API, Dynamic QR Code Generation

## Setup Instructions

### 1. Backend Service
1. Navigate to the `backend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the backend root:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/ecommerce-premium
   JWT_SECRET=your_super_secret_key
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_secret
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 2. Frontend Interface
1. Navigate to the `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### Special Features
- **Eggs Quantity**: The item cards dynamically inject an inline quantity selector when the "Eggs" category is selected.
- **QR Checkout**: At checkout, a dynamic UPI QR Code calculates your total for seamless alternative mobile payment.
- **Mock Fallback**: If Razorpay credentials are not provided or the internet drops, the storefront will fallback to a simulated successful order system to keep testing uninterrupted.
