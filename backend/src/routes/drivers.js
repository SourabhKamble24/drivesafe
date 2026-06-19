const express = require('express');
const router = express.Router();
const { supabase } = require('../config/supabase');
const { requireAuth } = require('../middleware/authMiddleware');

router.use(requireAuth);

// POST /drivers/register
router.post('/register', async (req, res) => {
  const { license_number, vehicle_category, night_driving_experience } = req.body;

  if (!license_number || !vehicle_category) {
    return res.status(400).json({ error: 'License number and vehicle category are required' });
  }

  try {
    const { data, error } = await supabase
      .from('drivers')
      .insert([{
        user_id: req.user.id,
        license_number,
        vehicle_category,
        night_driving_experience: night_driving_experience || false
      }])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ message: 'Driver registered successfully', driver: data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /drivers/documents
// In a real app, this would handle file uploads (e.g., using multer) and upload to Supabase Storage.
// For now, we mock the document verification.
router.post('/documents', async (req, res) => {
  try {
    // Mock successful upload and verification
    res.status(200).json({ message: 'Documents uploaded and verified successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT /drivers/status
router.put('/status', async (req, res) => {
  const { availability, current_lat, current_lng } = req.body;

  try {
    const { data: driver, error: fetchError } = await supabase
      .from('drivers')
      .select('id')
      .eq('user_id', req.user.id)
      .single();

    if (fetchError || !driver) {
      return res.status(404).json({ error: 'Driver profile not found' });
    }

    const { data, error } = await supabase
      .from('drivers')
      .update({ availability, current_lat, current_lng, updated_at: new Date() })
      .eq('id', driver.id)
      .select()
      .single();

    if (error) throw error;
    res.status(200).json({ message: 'Driver status updated', driver: data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
