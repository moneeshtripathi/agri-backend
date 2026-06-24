const express = require('express');
const cors = require('cors');
const authController = require('./controllers/authController');
const cropController = require('./controllers/cropController');
const paymentController = require('./controllers/paymentController');
const authMiddleware = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(express.json());

// Auth
app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);

// Crops
app.post('/api/crops', authMiddleware, cropController.uploadCrop);
app.get('/api/crops', authMiddleware, cropController.getAllCrops);

// Payments
app.post('/api/payments/order', authMiddleware, paymentController.createOrder);
app.post('/api/payments/verify', authMiddleware, paymentController.verifyPayment);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port \${PORT}`));