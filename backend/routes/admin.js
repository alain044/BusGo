const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const supabase = require('../config/supabase');
const { adminAuth, isAdmin } = require('../middleware/adminAuth');
const { toCamelCase } = require('../config/utils/transformers');
const router = express.Router();

// Admin Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data: admin, error } = await supabase
      .from('admins')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !admin) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { adminId: admin.id, role: admin.role }, 
      process.env.JWT_SECRET
    );
    
    res.json({
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create Admin/Staff
router.post('/create-staff', adminAuth, isAdmin, async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const { data: existing } = await supabase
      .from('admins')
      .select('id')
      .eq('email', email)
      .single();

    if (existing) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const { data: admin, error } = await supabase
      .from('admins')
      .insert([{ name, email, password: hashedPassword, role }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all staff
router.get('/staff', adminAuth, isAdmin, async (req, res) => {
  try {
    const { data: staff, error } = await supabase
      .from('admins')
      .select('id, name, email, role, created_at');

    if (error) throw error;

    res.json(staff);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete staff
router.delete('/staff/:id', adminAuth, isAdmin, async (req, res) => {
  try {
    const { error } = await supabase
      .from('admins')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;

    res.json({ message: 'Staff deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get Dashboard Stats
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const { count: totalBuses } = await supabase
      .from('buses')
      .select('*', { count: 'exact', head: true });

    const { count: totalBookings } = await supabase
      .from('bookings')
      .select('*', { count: 'exact', head: true });

    const { count: totalUsers } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true });

    const { data: confirmedBookings } = await supabase
      .from('bookings')
      .select('total_amount')
      .eq('status', 'confirmed');

    const totalRevenue = confirmedBookings?.reduce((sum, b) => sum + parseFloat(b.total_amount), 0) || 0;

    const { data: recentBookings } = await supabase
      .from('bookings')
      .select(`
        *,
        bus:buses(*),
        user:users(name, email)
      `)
      .order('booking_date', { ascending: false })
      .limit(5);

    res.json({
      totalBuses: totalBuses || 0,
      totalBookings: totalBookings || 0,
      totalUsers: totalUsers || 0,
      totalRevenue,
      recentBookings: toCamelCase(recentBookings || [])
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all bookings
router.get('/bookings', adminAuth, async (req, res) => {
  try {
    const { data: bookings, error } = await supabase
      .from('bookings')
      .select(`
        *,
        bus:buses(*),
        user:users(name, email, phone)
      `)
      .order('booking_date', { ascending: false });

    if (error) throw error;

    res.json(toCamelCase(bookings));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all users
router.get('/users', adminAuth, async (req, res) => {
  try {
    const { data: users, error } = await supabase
      .from('users')
      .select('id, name, email, phone, created_at');

    if (error) throw error;

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update bus
router.put('/buses/:id', adminAuth, async (req, res) => {
  try {
    const { data: bus, error } = await supabase
      .from('buses')
      .update(req.body)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;

    res.json(bus);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete bus
router.delete('/buses/:id', adminAuth, async (req, res) => {
  try {
    const { error } = await supabase
      .from('buses')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;

    res.json({ message: 'Bus deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;