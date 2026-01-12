const bcrypt = require('bcryptjs');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

async function createInitialAdmin() {
  try {
    // Check if admin exists
    const { data: existing } = await supabase
      .from('admins')
      .select('id')
      .eq('email', 'admin@busgo.com')
      .single();
    
    if (existing) {
      console.log('Admin already exists!');
      process.exit(0);
    }

    // Create admin
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    const { data, error } = await supabase
      .from('admins')
      .insert([{
        name: 'Admin',
        email: 'admin@busgo.com',
        password: hashedPassword,
        role: 'admin'
      }])
      .select()
      .single();

    if (error) throw error;

    console.log('Initial admin created successfully!');
    console.log('Email: admin@busgo.com');
    console.log('Password: admin123');
    console.log('Please change this password after first login!');

    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
}

createInitialAdmin();