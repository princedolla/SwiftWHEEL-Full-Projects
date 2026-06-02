const Joi = require('joi');
const { FuelLog, Vehicle } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/db');

const fuelSchema = Joi.object({
  vehicle_id: Joi.number().integer().required(),
  liters: Joi.number().precision(2).positive().required(),
  cost: Joi.number().precision(2).positive().required(),
  logged_at: Joi.date().required(),
});

/** GET /api/fuel-logs */
exports.getAll = async (req, res, next) => {
  try {
    const { vehicle_id, page = 1, limit = 10 } = req.query;
    const where = {};
    if (vehicle_id) where.vehicle_id = vehicle_id;

    const offset = (page - 1) * limit;
    const { count, rows } = await FuelLog.findAndCountAll({
      where,
      include: [{ model: Vehicle, as: 'vehicle', attributes: ['id', 'plate_number', 'model'] }],
      limit: Number(limit),
      offset: Number(offset),
      order: [['logged_at', 'DESC']],
    });

    res.json({ total: count, page: Number(page), limit: Number(limit), fuelLogs: rows });
  } catch (err) {
    next(err);
  }
};

/** GET /api/fuel-logs/summary */
exports.getSummary = async (req, res, next) => {
  try {
    const summary = await FuelLog.findAll({
      attributes: [
        'vehicle_id',
        [sequelize.fn('SUM', sequelize.col('liters')), 'total_liters'],
        [sequelize.fn('SUM', sequelize.col('cost')), 'total_cost'],
        [sequelize.fn('COUNT', sequelize.col('FuelLog.id')), 'entries'],
      ],
      include: [{ model: Vehicle, as: 'vehicle', attributes: ['plate_number', 'model', 'mileage'] }],
      group: ['vehicle_id'],
    });

    res.json(summary);
  } catch (err) {
    next(err);
  }
};

/** POST /api/fuel-logs */
exports.create = async (req, res, next) => {
  try {
    const { error, value } = fuelSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const vehicle = await Vehicle.findByPk(value.vehicle_id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found.' });

    const log = await FuelLog.create(value);
    res.status(201).json(log);
  } catch (err) {
    next(err);
  }
};

/** DELETE /api/fuel-logs/:id */
exports.remove = async (req, res, next) => {
  try {
    const log = await FuelLog.findByPk(req.params.id);
    if (!log) return res.status(404).json({ message: 'Fuel log not found.' });
    await log.destroy();
    res.json({ message: 'Fuel log deleted.' });
  } catch (err) {
    next(err);
  }
};
