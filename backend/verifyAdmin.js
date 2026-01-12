const bcrypt = require('bcryptjs');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

async function verifyAdmin() {
  try {
    console.log('Checking for admin account...\n');
    
    const { data: admin, error } = await supabase
      .from('admins')
      .select('*')
      .eq('email', 'admin@busgo.com')
      .maybeSingle();

    if (error) {
      console.error('Error querying database:', error);
      return;
    }

    if (!admin) {
      console.log('❌ No admin found with email: admin@busgo.com');
      console.log('Run: node backend/createAdmin.js to create the admin account');
      return;
    }

    console.log('✅ Admin found!');
    console.log('ID:', admin.id);
    console.log('Name:', admin.name);
    console.log('Email:', admin.email);
    console.log('Email (exact):', JSON.stringify(admin.email));
    console.log('Email length:', admin.email?.length);
    console.log('Role:', admin.role);
    console.log('Password hash exists:', !!admin.password);
    console.log('Password hash length:', admin.password?.length || 0);
    console.log('\nTesting password verification...');

    const testPassword = 'admin123';
    const isMatch = await bcrypt.compare(testPassword, admin.password);
    
    if (isMatch) {
      console.log('✅ Password "admin123" matches correctly!');
    } else {
      console.log('❌ Password "admin123" does NOT match!');
      console.log('The stored password hash might be incorrect.');
      console.log('Try running: node backend/createAdmin.js again');
    }

    console.log('\nTesting email query variations...');
    const testEmails = [
      'admin@busgo.com',
      'Admin@busgo.com',
      'ADMIN@BUSGO.COM',
      ' admin@busgo.com ',
      admin.email
    ];

    for (const testEmail of testEmails) {
      const { data: found } = await supabase
        .from('admins')
        .select('id')
        .eq('email', testEmail.trim().toLowerCase())
        .maybeSingle();
      console.log(`Query with "${testEmail}" -> Found:`, !!found);
    }

  } catch (error) {
    console.error('Error:', error);
  }
}

verifyAdmin();
