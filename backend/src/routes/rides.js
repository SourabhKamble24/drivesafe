const express = require('express');
const router = express.Router();
const { supabase } = require('../config/supabase');
const { requireAuth } = require('../middleware/authMiddleware');

router.use(requireAuth);

// POST /rides/create
router.post('/create', async (req, res) => {
  const { pickup_location, destination, fare } = req.body;

  if (!pickup_location || !destination) {
    return res.status(400).json({ error: 'Pickup location and destination are required' });
  }

  try {
    const { data, error } = await supabase
      .from('rides')
      .insert([{
        user_id: req.user.id,
        pickup_location,
        destination,
        fare,
        status: 'REQUESTED'
      }])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ message: 'Ride requested successfully', ride: data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /rides/start
router.post('/start', async (req, res) => {
  const { ride_id } = req.body;

  try {
    const { data, error } = await supabase
      .from('rides')
      .update({ status: 'STARTED', started_at: new Date() })
      .eq('ride_id', ride_id)
      .select()
      .single();

    if (error) throw error;
    res.status(200).json({ message: 'Ride started', ride: data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /rides/complete
router.post('/complete', async (req, res) => {
  const { ride_id } = req.body;

  try {
    const { data, error } = await supabase
      .from('rides')
      .update({ status: 'COMPLETED', completed_at: new Date() })
      .eq('ride_id', ride_id)
      .select()
      .single();

    if (error) throw error;
    res.status(200).json({ message: 'Ride completed', ride: data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /rides/cancel
router.post('/cancel', async (req, res) => {
  const { ride_id } = req.body;

  try {
    const { data, error } = await supabase
      .from('rides')
      .update({ status: 'CANCELLED' })
      .eq('ride_id', ride_id)
      .select()
      .single();

    if (error) throw error;
    res.status(200).json({ message: 'Ride cancelled', ride: data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /rides/tracking/:ride_id
router.get('/tracking/:ride_id', async (req, res) => {
    const { ride_id } = req.params;
    try {
        const { data: ride, error } = await supabase
            .from('rides')
            .select(`
                *,
                drivers ( current_lat, current_lng, vehicle_category, license_number )
            `)
            .eq('ride_id', ride_id)
            .single();

        if (error) throw error;
        res.status(200).json(ride);
    } catch(err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
