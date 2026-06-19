const express = require('express');
const router = express.Router();
const { supabase } = require('../config/supabase');

// POST /auth/send-otp
router.post('/send-otp', async (req, res) => {
  const { phone } = req.body;
  if (!phone) {
    return res.status(400).json({ error: 'Phone number is required' });
  }

  try {
    const { data, error } = await supabase.auth.signInWithOtp({
      phone: phone,
    });

    if (error) throw error;
    res.status(200).json({ message: 'OTP sent successfully', data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /auth/verify-otp
router.post('/verify-otp', async (req, res) => {
  const { phone, token } = req.body;
  if (!phone || !token) {
    return res.status(400).json({ error: 'Phone and token are required' });
  }

  try {
    const { data, error } = await supabase.auth.verifyOtp({
      phone: phone,
      token: token,
      type: 'sms',
    });

    if (error) throw error;

    // After successful verification, check if user exists in custom users table, if not, create it
    if (data.user) {
      const { data: existingUser, error: checkError } = await supabase
        .from('users')
        .select('id')
        .eq('id', data.user.id)
        .single();
      
      if (!existingUser && !checkError) {
        // Create user profile
        await supabase.from('users').insert([{
          id: data.user.id,
          phone: phone,
          name: 'New User', // Default name
        }]);
      }
    }

    res.status(200).json({ message: 'OTP verified successfully', session: data.session, user: data.user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /auth/login (Fallback for email/password if needed, but PRD specifies OTP)
// Will keep it simple for now, relying on OTP as per PRD
router.post('/login', async (req, res) => {
    res.status(501).json({ message: 'Please use OTP login as per requirements' });
});

// POST /auth/logout
router.post('/logout', async (req, res) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token provided' });

    try {
        const { error } = await supabase.auth.admin.signOut(token); // using admin or user token
        // In real scenario, client just deletes the token. If we want to invalidate:
        // await supabase.auth.signOut() works if context is bound. 
        res.status(200).json({ message: 'Logged out successfully' });
    } catch(err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
