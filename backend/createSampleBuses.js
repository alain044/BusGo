const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

const sampleBuses = [
  {
    bus_number: 'BUS001',
    from: 'New York',
    to: 'Boston',
    departure_time: '08:00',
    arrival_time: '12:00',
    price: 45,
    total_seats: 40,
    available_seats: 40,
    bus_type: 'AC',
    date: '2026-01-15'
  },
  {
    bus_number: 'BUS002',
    from: 'New York',
    to: 'Boston',
    departure_time: '14:00',
    arrival_time: '18:00',
    price: 50,
    total_seats: 40,
    available_seats: 40,
    bus_type: 'Sleeper',
    date: '2026-01-15'
  },
  {
    bus_number: 'BUS003',
    from: 'Boston',
    to: 'New York',
    departure_time: '09:00',
    arrival_time: '13:00',
    price: 45,
    total_seats: 40,
    available_seats: 40,
    bus_type: 'AC',
    date: '2026-01-15'
  },
  {
    bus_number: 'BUS004',
    from: 'Los Angeles',
    to: 'San Francisco',
    departure_time: '07:00',
    arrival_time: '13:00',
    price: 65,
    total_seats: 35,
    available_seats: 35,
    bus_type: 'Semi-Sleeper',
    date: '2026-01-16'
  },
  {
    bus_number: 'BUS005',
    from: 'Chicago',
    to: 'Detroit',
    departure_time: '10:00',
    arrival_time: '15:00',
    price: 40,
    total_seats: 40,
    available_seats: 40,
    bus_type: 'Non-AC',
    date: '2026-01-16'
  },
  {
    bus_number: 'BUS006',
    from: 'Miami',
    to: 'Orlando',
    departure_time: '06:00',
    arrival_time: '10:00',
    price: 35,
    total_seats: 45,
    available_seats: 45,
    bus_type: 'AC',
    date: '2026-01-17'
  }
];

async function createSampleBuses() {
  try {
    // Clear existing buses
    await supabase.from('buses').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    console.log('Cleared existing buses');

    // Insert sample buses
    const { data, error } = await supabase
      .from('buses')
      .insert(sampleBuses)
      .select();

    if (error) throw error;

    console.log('Sample buses created successfully!');
    console.log(`Created ${data.length} buses`);

    process.exit(0);
  } catch (error) {
    console.error('Error creating buses:', error);
    process.exit(1);
  }
}

createSampleBuses();