const jwt = require('jsonwebtoken');
const supabase = require('../config/supabase');

const adminAuth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'No authentication token' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const { data: admin, error } = await supabase
      .from('admins')
      .select('id, role')
      .eq('id', decoded.adminId)
      .single();

    if (error || !admin) {
      return res.status(401).json({ message: 'Admin not found' });
    }

    req.adminId = decoded.adminId;
    req.adminRole = admin.role;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const isAdmin = (req, res, next) => {
  if (req.adminRole !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admin only.' });
  }
  next();
};

module.exports = { adminAuth, isAdmin };