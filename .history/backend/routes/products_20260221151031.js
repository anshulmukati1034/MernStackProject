const express = require('express');
const router = express.Router();
const { authMiddleware, requireRole } = require('../middleware/auth');
const { listProducts, getProduct, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');

router.get('/', listProducts);
router.get('/:id', getProduct);

router.post('/', authMiddleware, requireRole(['vendor']), createProduct);
router.put('/:id', authMiddleware, requireRole(['vendor']), updateProduct);
router.delete('/:id', authMiddleware, requireRole(['vendor','admin']), deleteProduct);

module.exports = router;
