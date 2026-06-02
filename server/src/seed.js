/**
 * Seed script – populates the database with sample data for development.
 * Run: npm run seed
 */
require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User, Vehicle, Driver, Trip, FuelLog, Maintenance } = require('./models');

const seed = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true }); // ⚠️ Drops all tables!
    console.log('🗄️  Tables recreated.');

    // ── Users ──
    const hash = await bcrypt.hash('password123', 12);
    await User.bulkCreate([
      { name: 'Admin User', email: 'admin@swiftwheels.com', password: hash, role: 'admin' },
      { name: 'Manager User', email: 'manager@swiftwheels.com', password: hash, role: 'manager' },
      { name: 'Staff User', email: 'staff@swiftwheels.com', password: hash, role: 'staff' },
    ]);
    console.log('👤 Users seeded.');

    // ── Vehicles ──
    const vehicles = await Vehicle.bulkCreate([
      { plate_number: 'SW-1001', model: 'Toyota Hilux', year: 2022, capacity: 1.5, status: 'active', mileage: 45000 },
      { plate_number: 'SW-1002', model: 'Ford Transit', year: 2021, capacity: 3.0, status: 'active', mileage: 78000 },
      { plate_number: 'SW-1003', model: 'Isuzu NQR', year: 2020, capacity: 5.0, status: 'maintenance', mileage: 120000 },
      { plate_number: 'SW-1004', model: 'Mercedes Sprinter', year: 2023, capacity: 2.5, status: 'active', mileage: 15000 },
      { plate_number: 'SW-1005', model: 'Mitsubishi Canter', year: 2019, capacity: 4.0, status: 'out_of_service', mileage: 200000 },
    ]);
    console.log('🚘 Vehicles seeded.');

    // ── Drivers ──
    const drivers = await Driver.bulkCreate([
      { name: 'John Kamau', license_number: 'DL-20220001', phone: '+254700111222', status: 'available' },
      { name: 'Mary Wanjiru', license_number: 'DL-20210002', phone: '+254700333444', status: 'available' },
      { name: 'Peter Omondi', license_number: 'DL-20200003', phone: '+254700555666', status: 'on_trip' },
      { name: 'Grace Muthoni', license_number: 'DL-20230004', phone: '+254700777888', status: 'available' },
    ]);
    console.log('👨‍✈️ Drivers seeded.');

    // ── Trips ──
    await Trip.bulkCreate([
      {
        vehicle_id: vehicles[0].id, driver_id: drivers[0].id,
        start_location: 'Nairobi CBD', end_location: 'Mombasa Port',
        start_time: new Date('2024-06-01T08:00:00'), end_time: new Date('2024-06-01T16:00:00'),
        status: 'completed', cost: 15000,
      },
      {
        vehicle_id: vehicles[1].id, driver_id: drivers[2].id,
        start_location: 'Kisumu', end_location: 'Nakuru',
        start_time: new Date('2024-06-10T07:00:00'), end_time: null,
        status: 'in_progress', cost: null,
      },
      {
        vehicle_id: vehicles[3].id, driver_id: drivers[1].id,
        start_location: 'Eldoret', end_location: 'Nairobi',
        start_time: new Date('2024-06-15T06:00:00'), end_time: null,
        status: 'scheduled', cost: 12000,
      },
    ]);
    console.log('📦 Trips seeded.');

    // ── Fuel Logs ──
    await FuelLog.bulkCreate([
      { vehicle_id: vehicles[0].id, liters: 60, cost: 10200, logged_at: '2024-06-01' },
      { vehicle_id: vehicles[1].id, liters: 80, cost: 13600, logged_at: '2024-06-05' },
      { vehicle_id: vehicles[0].id, liters: 55, cost: 9350, logged_at: '2024-06-10' },
      { vehicle_id: vehicles[3].id, liters: 45, cost: 7650, logged_at: '2024-06-12' },
    ]);
    console.log('⛽ Fuel logs seeded.');

    // ── Maintenance ──
    const today = new Date().toISOString().split('T')[0];
    await Maintenance.bulkCreate([
      { vehicle_id: vehicles[2].id, service_date: '2024-05-20', description: 'Engine overhaul', cost: 85000, status: 'in_progress' },
      { vehicle_id: vehicles[0].id, service_date: today, description: 'Oil change & filter', cost: 5000, status: 'scheduled' },
      { vehicle_id: vehicles[1].id, service_date: '2024-07-01', description: 'Brake pad replacement', cost: 12000, status: 'scheduled' },
    ]);
    console.log('🔧 Maintenance records seeded.');

    console.log('\n✅ Seed complete! You can log in with:');
    console.log('   admin@swiftwheels.com / password123');
    console.log('   manager@swiftwheels.com / password123');
    console.log('   staff@swiftwheels.com / password123');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
};

seed();
