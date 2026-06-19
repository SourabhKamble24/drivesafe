const express = require('express');
const router = express.Router();
const { supabase } = require('../config/supabase');
const { requireAuth } = require('../middleware/authMiddleware');

router.use(requireAuth);

// POST /sos/trigger
router.post('/trigger', async (req, res) => {
  const { ride_id, lat, lng } = req.body;

  if (!lat || !lng) {
    return res.status(400).json({ error: 'Latitude and Longitude are required for SOS' });
  }

  try {
    const { data, error } = await supabase
      .from('sos_logs')
      .insert([{
        user_id: req.user.id,
        ride_id,
        lat,
        lng,
        status: 'ACTIVE'
      }])
      .select()
      .single();

    if (error) throw error;

    // In a real application, this would:
    // 1. Send immediate SMS/Push to Emergency Contacts
    // 2. Alert the Admin Dashboard via Websockets/Realtime
    // 3. Potentially dispatch to local authorities via APIs

    res.status(201).json({ message: 'SOS Triggered Successfully! Help is on the way.', log: data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /sos/status
router.get('/status', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('sos_logs')
      .select('*')
      .eq('user_id', req.user.id)
      .eq('status', 'ACTIVE')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.status(200).json({ active_sos: data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
