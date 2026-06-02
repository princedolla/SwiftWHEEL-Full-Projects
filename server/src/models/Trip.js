const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Trip = sequelize.define('Trip', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  vehicle_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
  driver_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
  },
  start_location: {
    type: DataTypes.STRING(200),
    allowNull: false,
  },
  end_location: {
    type: DataTypes.STRING(200),
    allowNull: false,
  },
  start_time: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  end_time: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('scheduled', 'in_progress', 'completed', 'cancelled'),
    allowNull: false,
    defaultValue: 'scheduled',
  },
  cost: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
  },
}, {
  tableName: 'trips',
  timestamps: true,
  underscored: true,
});

module.exports = Trip;
