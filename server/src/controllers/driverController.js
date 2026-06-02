const Joi = require('joi');
const { Driver } = require('../models');
const { Op } = require('sequelize');

const driverSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  license_number: Joi.string().max(50).required(),
  phone: Joi.string().max(20).allow('', null),
  status: Joi.string().valid('available', 'on_trip', 'unavailable').default('available'),
});

/** GET /api/drivers */
exports.getAll = async (req, res, next) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { license_number: { [Op.like]: `%${search}%` } },
      ];
    }
    if (status) where.status = status;

    const offset = (page - 1) * limit;
    const { count, rows } = await Driver.findAndCountAll({
      where,
      limit: Number(limit),
      offset: Number(offset),
      order: [['created_at', 'DESC']],
    });

    res.json({ total: count, page: Number(page), limit: Number(limit), drivers: rows });
  } catch (err) {
    next(err);
  }
};

/** GET /api/drivers/:id */
exports.getById = async (req, res, next) => {
  try {
    const driver = await Driver.findByPk(req.params.id);
    if (!driver) return res.status(404).json({ message: 'Driver not found.' });
    res.json(driver);
  } catch (err) {
    next(err);
  }
};

/** POST /api/drivers */
exports.create = async (req, res, next) => {
  try {
    const { error, value } = driverSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const driver = await Driver.create(value);
    res.status(201).json(driver);
  } catch (err) {
    next(err);
  }
};

/** PUT /api/drivers/:id */
exports.update = async (req, res, next) => {
  try {
    const driver = await Driver.findByPk(req.params.id);
    if (!driver) return res.status(404).json({ message: 'Driver not found.' });

    const { error, value } = driverSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    await driver.update(value);
    res.json(driver);
  } catch (err) {
    next(err);
  }
};

/** DELETE /api/drivers/:id */
exports.remove = async (req, res, next) => {
  try {
    const driver = await Driver.findByPk(req.params.id);
    if (!driver) return res.status(404).json({ message: 'Driver not found.' });
    await driver.destroy();
    res.json({ message: 'Driver deleted.' });
  } catch (err) {
    next(err);
  }
};
