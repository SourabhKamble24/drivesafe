const express = require('express');
const router = express.Router();
const { supabase } = require('../config/supabase');
const { requireAuth } = require('../middleware/authMiddleware');

router.use(requireAuth);

// POST /payments/create-order
router.post('/create-order', async (req, res) => {
  const { ride_id, amount, method } = req.body;

  if (!ride_id || !amount) {
    return res.status(400).json({ error: 'Ride ID and amount are required' });
  }

  try {
    // In a real application, you would integrate with Razorpay/PhonePe here
    // e.g., const order = await razorpay.orders.create({ amount: amount * 100, currency: 'INR' });

    // Mock order creation
    const { data: payment, error } = await supabase
      .from('payments')
      .insert([{
        ride_id,
        amount,
        method: method || 'UPI',
        status: 'PENDING'
      }])
      .select()
      .single();

    if (error) throw error;
    
    // Mock Razorpay Order ID
    const mockOrderId = `order_${Math.random().toString(36).substring(7)}`;

    res.status(201).json({ message: 'Payment order created', order_id: mockOrderId, payment });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /payments/verify
router.post('/verify', async (req, res) => {
  const { payment_id, order_id, signature } = req.body; // Normally from Razorpay

  try {
    // In a real app, verify the signature using Razorpay secret
    
    // Update the payment status to SUCCESS
    const { data, error } = await supabase
      .from('payments')
      .update({ status: 'SUCCESS', updated_at: new Date() })
      .eq('payment_id', payment_id)
      .select()
      .single();

    if (error) throw error;
    res.status(200).json({ message: 'Payment verified successfully', payment: data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /payments/refund
router.post('/refund', async (req, res) => {
    const { payment_id } = req.body;
  
    try {
      // Mock refund process
      const { data, error } = await supabase
        .from('payments')
        .update({ status: 'REFUNDED', updated_at: new Date() })
        .eq('payment_id', payment_id)
        .select()
        .single();
  
      if (error) throw error;
      res.status(200).json({ message: 'Payment refunded', payment: data });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

module.exports = router;
