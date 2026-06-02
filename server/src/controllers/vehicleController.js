const Joi = require('joi');
const { Vehicle } = require('../models');
const { Op } = require('sequelize');

const vehicleSchema = Joi.object({
  plate_number: Joi.string().max(20).required(),
  model: Joi.string().max(100).allow('', null),
  year: Joi.number().integer().min(1900).max(2100).allow(null),
  capacity: Joi.number().precision(2).allow(null),
  status: Joi.string().valid('active', 'maintenance', 'out_of_service').default('active'),
  mileage: Joi.number().integer().min(0).default(0),
});

/** GET /api/vehicles */
exports.getAll = async (req, res, next) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { plate_number: { [Op.like]: `%${search}%` } },
        { model: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status) where.status = status;

    const offset = (page - 1) * limit;
    const { count, rows } = await Vehicle.findAndCountAll({
      where,
      limit: Number(limit),
      offset: Number(offset),
      order: [['created_at', 'DESC']],
    });

    res.json({ total: count, page: Number(page), limit: Number(limit), vehicles: rows });
  } catch (err) {
    next(err);
  }
};

/** GET /api/vehicles/:id */
exports.getById = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByPk(req.params.id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found.' });
    res.json(vehicle);
  } catch (err) {
    next(err);
  }
};

/** POST /api/vehicles */
exports.create = async (req, res, next) => {
  try {
    const { error, value } = vehicleSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const vehicle = await Vehicle.create(value);
    res.status(201).json(vehicle);
  } catch (err) {
    next(err);
  }
};

/** PUT /api/vehicles/:id */
exports.update = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByPk(req.params.id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found.' });

    const { error, value } = vehicleSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    await vehicle.update(value);
    res.json(vehicle);
  } catch (err) {
    next(err);
  }
};

/** DELETE /api/vehicles/:id */
exports.remove = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findByPk(req.params.id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found.' });
    await vehicle.destroy();
    res.json({ message: 'Vehicle deleted.' });
  } catch (err) {
    next(err);
  }
};
