const express = require('express');
const router = express.Router();
const { authMiddleware, requireRole } = require('../middleware/auth');
const { getVendorProfile, updateVendor } = require('../controllers/vendorController');

router.get('/:id', getVendorProfile);
router.put('/:id', authMiddleware, requireRole(['vendor','admin']), updateVendor);
router.get('/me/products', authMiddleware, requireRole(['vendor']), require('../controllers/vendorController').getMyProducts);
router.get('/me/analytics', authMiddleware, requireRole(['vendor']), require('../controllers/vendorController').getVendorAnalytics);

module.exports = router;
