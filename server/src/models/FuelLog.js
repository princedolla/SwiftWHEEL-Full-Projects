const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const FuelLog = sequelize.define('FuelLog', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  vehicle_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
  liters: {
    type: DataTypes.DECIMAL(8, 2),
    allowNull: false,
  },
  cost: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  logged_at: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
}, {
  tableName: 'fuel_logs',
  timestamps: true,
  underscored: true,
});

module.exports = FuelLog;
