const router = require('express').Router();
const ctrl = require('../controllers/fuelController');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate);

router.get('/', ctrl.getAll);
router.get('/summary', ctrl.getSummary);
router.post('/', authorize('admin', 'manager', 'staff'), ctrl.create);
router.delete('/:id', authorize('admin', 'manager'), ctrl.remove);

module.exports = router;
