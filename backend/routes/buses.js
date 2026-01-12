const express = require('express');
const supabase = require('../config/supabase');
const { toCamelCase } = require('../config/utils/transformers');
const router = express.Router();

// Search buses
router.get('/search', async (req, res) => {
  try {
    const { from, to, date } = req.query;
    
    let query = supabase
      .from('buses')
      .select('*')
      .gt('available_seats', 0);

    if (from) {
      query = query.ilike('from', `%${from}%`);
    }
    if (to) {
      query = query.ilike('to', `%${to}%`);
    }
    if (date) {
      query = query.eq('date', date);
    }

    const { data: buses, error } = await query;

    if (error) throw error;

    res.json(toCamelCase(buses));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const { data: buses, error } = await supabase
      .from('buses')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json(toCamelCase(buses));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add bus
router.post('/', async (req, res) => {
  try {
    const { data: bus, error } = await supabase
      .from('buses')
      .insert([req.body])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json(bus);
  } catch (error) {
    console.log('error:',error);
    
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;