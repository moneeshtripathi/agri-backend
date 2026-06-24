const Razorpay = require('razorpay');
const pool = require('../config/db');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

exports.createOrder = async (req, res) => {
  const { crop_id, amount } = req.body;
  try {
    const options = {
      amount: amount * 100, // Amount in paise
      currency: "INR",
      receipt: `receipt_crop_\${crop_id}`
    };
    const order = await razorpay.orders.create(options);
    
    await pool.query(
      'INSERT INTO orders (crop_id, buyer_id, razorpay_order_id, status) VALUES ($1, $2, $3, $4)',
      [crop_id, req.user.id, order.id, 'created']
    );

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id } = req.body;
  try {
    await pool.query(
      'UPDATE orders SET razorpay_payment_id = $1, status = $2 WHERE razorpay_order_id = $3',
      [razorpay_payment_id, 'paid', razorpay_order_id]
    );
    res.json({ success: true, message: "Payment tracked successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};