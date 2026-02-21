const express = require('express');
const router = express.Router();
const { authMiddleware, requireRole } = require('../middleware/auth');
const { getVendorProfile, updateVendor } = require('../controllers/vendorController');

router.get('/:id', getVendorProfile);
router.put('/:id', authMiddleware, requireRole(['vendor','admin']), updateVendor);

module.exports = router;
