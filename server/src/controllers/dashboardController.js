const { Vehicle, Driver, Trip, FuelLog, Maintenance } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/db');

/**
 * GET /api/dashboard
 * Returns aggregate stats for the dashboard cards and alerts.
 */
exports.getStats = async (req, res, next) => {
  try {
    // Vehicle counts by status
    const totalVehicles = await Vehicle.count();
    const activeVehicles = await Vehicle.count({ where: { status: 'active' } });
    const maintenanceVehicles = await Vehicle.count({ where: { status: 'maintenance' } });

    // Driver counts
    const totalDrivers = await Driver.count();
    const availableDrivers = await Driver.count({ where: { status: 'available' } });

    // Trip counts
    const totalTrips = await Trip.count();
    const activeTrips = await Trip.count({ where: { status: 'in_progress' } });
    const scheduledTrips = await Trip.count({ where: { status: 'scheduled' } });

    // Fuel totals
    const fuelAgg = await FuelLog.findOne({
      attributes: [
        [sequelize.fn('COALESCE', sequelize.fn('SUM', sequelize.col('cost')), 0), 'total_fuel_cost'],
        [sequelize.fn('COALESCE', sequelize.fn('SUM', sequelize.col('liters')), 0), 'total_liters'],
      ],
      raw: true,
    });

    // Maintenance alerts (due today or overdue, not completed)
    const today = new Date().toISOString().split('T')[0];
    const maintenanceAlerts = await Maintenance.count({
      where: {
        status: { [Op.ne]: 'completed' },
        service_date: { [Op.lte]: today },
      },
    });

    // Recent trips
    const recentTrips = await Trip.findAll({
      include: [
        { model: Vehicle, as: 'vehicle', attributes: ['plate_number', 'model'] },
        { model: Driver, as: 'driver', attributes: ['name'] },
      ],
      order: [['created_at', 'DESC']],
      limit: 5,
    });

    res.json({
      vehicles: { total: totalVehicles, active: activeVehicles, maintenance: maintenanceVehicles },
      drivers: { total: totalDrivers, available: availableDrivers },
      trips: { total: totalTrips, active: activeTrips, scheduled: scheduledTrips },
      fuel: { totalCost: Number(fuelAgg.total_fuel_cost), totalLiters: Number(fuelAgg.total_liters) },
      maintenanceAlerts,
      recentTrips,
    });
  } catch (err) {
    next(err);
  }
};
