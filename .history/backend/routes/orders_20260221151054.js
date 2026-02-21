const express = require('express');
const router = express.Router();
const { authMiddleware, requireRole } = require('../middleware/auth');
const { createOrder, getOrder, listOrders } = require('../controllers/orderController');

router.post('/', authMiddleware, requireRole(['buyer']), createOrder);
router.get('/:id', authMiddleware, getOrder);
router.get('/', authMiddleware, listOrders);

module.exports = router;
