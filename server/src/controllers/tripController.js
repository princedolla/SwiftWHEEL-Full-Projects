const Joi = require('joi');
const { Trip, Vehicle, Driver } = require('../models');
const { Op } = require('sequelize');

const tripSchema = Joi.object({
  vehicle_id: Joi.number().integer().required(),
  driver_id: Joi.number().integer().required(),
  start_location: Joi.string().max(200).required(),
  end_location: Joi.string().max(200).required(),
  start_time: Joi.date().allow(null),
  end_time: Joi.date().allow(null),
  status: Joi.string().valid('scheduled', 'in_progress', 'completed', 'cancelled').default('scheduled'),
  cost: Joi.number().precision(2).allow(null),
});

/** GET /api/trips */
exports.getAll = async (req, res, next) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { start_location: { [Op.like]: `%${search}%` } },
        { end_location: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status) where.status = status;

    const offset = (page - 1) * limit;
    const { count, rows } = await Trip.findAndCountAll({
      where,
      include: [
        { model: Vehicle, as: 'vehicle', attributes: ['id', 'plate_number', 'model'] },
        { model: Driver, as: 'driver', attributes: ['id', 'name'] },
      ],
      limit: Number(limit),
      offset: Number(offset),
      order: [['created_at', 'DESC']],
    });

    res.json({ total: count, page: Number(page), limit: Number(limit), trips: rows });
  } catch (err) {
    next(err);
  }
};

/** GET /api/trips/:id */
exports.getById = async (req, res, next) => {
  try {
    const trip = await Trip.findByPk(req.params.id, {
      include: [
        { model: Vehicle, as: 'vehicle' },
        { model: Driver, as: 'driver' },
      ],
    });
    if (!trip) return res.status(404).json({ message: 'Trip not found.' });
    res.json(trip);
  } catch (err) {
    next(err);
  }
};

/** POST /api/trips */
exports.create = async (req, res, next) => {
  try {
    const { error, value } = tripSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    // Verify vehicle and driver exist
    const vehicle = await Vehicle.findByPk(value.vehicle_id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found.' });

    const driver = await Driver.findByPk(value.driver_id);
    if (!driver) return res.status(404).json({ message: 'Driver not found.' });

    const trip = await Trip.create(value);

    // Update driver status
    if (value.status === 'in_progress') {
      await driver.update({ status: 'on_trip' });
    }

    res.status(201).json(trip);
  } catch (err) {
    next(err);
  }
};

/** PUT /api/trips/:id */
exports.update = async (req, res, next) => {
  try {
    const trip = await Trip.findByPk(req.params.id);
    if (!trip) return res.status(404).json({ message: 'Trip not found.' });

    const { error, value } = tripSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    await trip.update(value);

    // If trip completed, set driver back to available
    if (value.status === 'completed' || value.status === 'cancelled') {
      const driver = await Driver.findByPk(trip.driver_id);
      if (driver) await driver.update({ status: 'available' });
    }

    res.json(trip);
  } catch (err) {
    next(err);
  }
};

/** DELETE /api/trips/:id */
exports.remove = async (req, res, next) => {
  try {
    const trip = await Trip.findByPk(req.params.id);
    if (!trip) return res.status(404).json({ message: 'Trip not found.' });
    await trip.destroy();
    res.json({ message: 'Trip deleted.' });
  } catch (err) {
    next(err);
  }
};
