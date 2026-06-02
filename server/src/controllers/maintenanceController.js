const Joi = require('joi');
const { Maintenance, Vehicle } = require('../models');
const { Op } = require('sequelize');

const maintenanceSchema = Joi.object({
  vehicle_id: Joi.number().integer().required(),
  service_date: Joi.date().required(),
  description: Joi.string().allow('', null),
  cost: Joi.number().precision(2).allow(null),
  status: Joi.string().valid('scheduled', 'in_progress', 'completed').default('scheduled'),
});

/** GET /api/maintenance */
exports.getAll = async (req, res, next) => {
  try {
    const { vehicle_id, status, page = 1, limit = 10 } = req.query;
    const where = {};
    if (vehicle_id) where.vehicle_id = vehicle_id;
    if (status) where.status = status;

    const offset = (page - 1) * limit;
    const { count, rows } = await Maintenance.findAndCountAll({
      where,
      include: [{ model: Vehicle, as: 'vehicle', attributes: ['id', 'plate_number', 'model'] }],
      limit: Number(limit),
      offset: Number(offset),
      order: [['service_date', 'ASC']],
    });

    res.json({ total: count, page: Number(page), limit: Number(limit), records: rows });
  } catch (err) {
    next(err);
  }
};

/** GET /api/maintenance/alerts – upcoming & overdue service */
exports.getAlerts = async (req, res, next) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const alerts = await Maintenance.findAll({
      where: {
        status: { [Op.ne]: 'completed' },
        service_date: { [Op.lte]: today },
      },
      include: [{ model: Vehicle, as: 'vehicle', attributes: ['id', 'plate_number', 'model'] }],
      order: [['service_date', 'ASC']],
    });
    res.json(alerts);
  } catch (err) {
    next(err);
  }
};

/** POST /api/maintenance */
exports.create = async (req, res, next) => {
  try {
    const { error, value } = maintenanceSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const vehicle = await Vehicle.findByPk(value.vehicle_id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found.' });

    const record = await Maintenance.create(value);
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
};

/** PUT /api/maintenance/:id */
exports.update = async (req, res, next) => {
  try {
    const record = await Maintenance.findByPk(req.params.id);
    if (!record) return res.status(404).json({ message: 'Record not found.' });

    const { error, value } = maintenanceSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    await record.update(value);

    // If completed, set vehicle back to active
    if (value.status === 'completed') {
      const vehicle = await Vehicle.findByPk(record.vehicle_id);
      if (vehicle && vehicle.status === 'maintenance') {
        await vehicle.update({ status: 'active' });
      }
    }

    res.json(record);
  } catch (err) {
    next(err);
  }
};

/** DELETE /api/maintenance/:id */
exports.remove = async (req, res, next) => {
  try {
    const record = await Maintenance.findByPk(req.params.id);
    if (!record) return res.status(404).json({ message: 'Record not found.' });
    await record.destroy();
    res.json({ message: 'Maintenance record deleted.' });
  } catch (err) {
    next(err);
  }
};
