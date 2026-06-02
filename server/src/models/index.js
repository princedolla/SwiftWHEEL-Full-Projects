const sequelize = require('../config/db');
const User = require('./User');
const Vehicle = require('./Vehicle');
const Driver = require('./Driver');
const Trip = require('./Trip');
const FuelLog = require('./FuelLog');
const Maintenance = require('./Maintenance');

// ──── Associations ────

// Trip belongs to Vehicle and Driver
Trip.belongsTo(Vehicle, { foreignKey: 'vehicle_id', as: 'vehicle' });
Trip.belongsTo(Driver, { foreignKey: 'driver_id', as: 'driver' });
Vehicle.hasMany(Trip, { foreignKey: 'vehicle_id', as: 'trips' });
Driver.hasMany(Trip, { foreignKey: 'driver_id', as: 'trips' });

// FuelLog belongs to Vehicle
FuelLog.belongsTo(Vehicle, { foreignKey: 'vehicle_id', as: 'vehicle' });
Vehicle.hasMany(FuelLog, { foreignKey: 'vehicle_id', as: 'fuelLogs' });

// Maintenance belongs to Vehicle
Maintenance.belongsTo(Vehicle, { foreignKey: 'vehicle_id', as: 'vehicle' });
Vehicle.hasMany(Maintenance, { foreignKey: 'vehicle_id', as: 'maintenanceRecords' });

module.exports = {
  sequelize,
  User,
  Vehicle,
  Driver,
  Trip,
  FuelLog,
  Maintenance,
};
