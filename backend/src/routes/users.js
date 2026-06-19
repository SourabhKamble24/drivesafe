const express = require('express');
const router = express.Router();
const { supabase } = require('../config/supabase');
const { requireAuth } = require('../middleware/authMiddleware');

router.use(requireAuth);

// GET /users/profile
router.get('/profile', async (req, res) => {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', req.user.id)
      .single();

    if (error) throw error;
    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT /users/profile
router.put('/profile', async (req, res) => {
  const { name, email, home_address } = req.body;
  
  try {
    const { data, error } = await supabase
      .from('users')
      .update({ name, email, home_address, updated_at: new Date() })
      .eq('id', req.user.id)
      .select()
      .single();

    if (error) throw error;
    res.status(200).json({ message: 'Profile updated successfully', user: data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /users/emergency-contact
router.post('/emergency-contact', async (req, res) => {
  const { name, phone, relation } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and phone are required' });
  }

  try {
    const { data, error } = await supabase
      .from('emergency_contacts')
      .insert([{
        user_id: req.user.id,
        name,
        phone,
        relation
      }])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ message: 'Emergency contact added successfully', contact: data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
