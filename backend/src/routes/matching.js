const express = require('express');
const router = express.Router();
const { supabase } = require('../config/supabase');
const { requireAuth } = require('../middleware/authMiddleware');

router.use(requireAuth);

// POST /matching/find-driver
router.post('/find-driver', async (req, res) => {
  const { pickup_location, ride_id, vehicle_category } = req.body;

  if (!pickup_location || !ride_id) {
    return res.status(400).json({ error: 'Pickup location and ride ID are required' });
  }

  try {
    // In a real application, we would use PostGIS for geospatial queries to find nearby drivers.
    // We would also consider the driver's score, rating, and acceptance rate here.
    // For MVP, we will just fetch the first available driver that matches the category.
    let query = supabase
      .from('drivers')
      .select('*')
      .eq('availability', true);
      
    if (vehicle_category) {
        query = query.eq('vehicle_category', vehicle_category);
    }

    const { data: drivers, error } = await query.limit(5);

    if (error) throw error;

    if (!drivers || drivers.length === 0) {
      return res.status(404).json({ message: 'No drivers available at the moment' });
    }

    // Mock AI Match: Just pick the highest rated driver from the list
    drivers.sort((a, b) => b.rating - a.rating);
    const assignedDriver = drivers[0];

    // Update ride with assigned driver
    const { data: updatedRide, error: rideUpdateError } = await supabase
        .from('rides')
        .update({ driver_id: assignedDriver.id, status: 'ACCEPTED' })
        .eq('ride_id', ride_id)
        .select()
        .single();
        
    if (rideUpdateError) throw rideUpdateError;

    res.status(200).json({ 
        message: 'Driver matched successfully', 
        driver: assignedDriver,
        ride: updatedRide
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
