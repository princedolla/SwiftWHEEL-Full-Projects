const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Driver = sequelize.define('Driver', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  license_number: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('available', 'on_trip', 'unavailable'),
    allowNull: false,
    defaultValue: 'available',
  },
}, {
  tableName: 'drivers',
  timestamps: true,
  underscored: true,
});

module.exports = Driver;
