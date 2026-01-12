const express = require('express');
const supabase = require('../config/supabase');
const auth = require('../middleware/auth');
const { toCamelCase } = require('../config/utils/transformers');
const router = express.Router();

// Create booking
router.post('/', auth, async (req, res) => {
  try {
    const { busId, seats, passengerName, passengerPhone } = req.body;

    // Get bus
    const { data: bus, error: busError } = await supabase
      .from('buses')
      .select('*')
      .eq('id', busId)
      .single();

    if (busError || !bus) {
      return res.status(404).json({ message: 'Bus not found' });
    }

    if (bus.available_seats < seats) {
      return res.status(400).json({ message: 'Not enough seats available' });
    }

    const totalAmount = bus.price * seats;

    // Create booking
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .insert([{
        user_id: req.userId,
        bus_id: busId,
        seats,
        total_amount: totalAmount,
        passenger_name: passengerName,
        passenger_phone: passengerPhone,
        status: 'confirmed'
      }])
      .select()
      .single();

    if (bookingError) throw bookingError;

    // Update available seats
    const { error: updateError } = await supabase
      .from('buses')
      .update({ available_seats: bus.available_seats - seats })
      .eq('id', busId);

    if (updateError) throw updateError;

    // Fetch booking with bus details
    const { data: bookingWithBus } = await supabase
      .from('bookings')
      .select(`
        *,
        bus:buses(*)
      `)
      .eq('id', booking.id)
      .single();

    res.status(201).json(toCamelCase(bookingWithBus));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user bookings
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const { data: bookings, error } = await supabase
      .from('bookings')
      .select(`
        *,
        bus:buses(*)
      `)
      .eq('user_id', req.userId)
      .order('booking_date', { ascending: false });

    if (error) throw error;

    res.json(toCamelCase(bookings));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Cancel booking
router.patch('/:id/cancel', auth, async (req, res) => {
  try {
    // Get booking
    const { data: booking, error: fetchError } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', req.params.id)
      .eq('user_id', req.userId)
      .single();

    if (fetchError || !booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking already cancelled' });
    }

    // Update booking status
    const { data: updatedBooking, error: updateError } = await supabase
      .from('bookings')
      .update({ status: 'cancelled' })
      .eq('id', req.params.id)
      .select()
      .single();

    if (updateError) throw updateError;

    // Restore seats
    const { data: bus } = await supabase
      .from('buses')
      .select('available_seats')
      .eq('id', booking.bus_id)
      .single();

    await supabase
      .from('buses')
      .update({ available_seats: bus.available_seats + booking.seats })
      .eq('id', booking.bus_id);

    res.json(toCamelCase(updatedBooking));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;