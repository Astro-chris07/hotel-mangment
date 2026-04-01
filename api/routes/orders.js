const express = require('express');
const router = express.Router();
const { createOrder, getOrders, updateOrderStatus, getOrdersByTable } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createOrder);
router.get('/', protect, getOrders);
router.put('/:id', protect, updateOrderStatus);
router.get('/table/:tableId', protect, getOrdersByTable);

module.exports = router;
