const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const { protect } = require('../middlewares/auth.middleware');
const { authorizeAdmin } = require('../middlewares/role.middleware');

router.post('/', protect, orderController.createOrder);
router.get('/user', protect, orderController.getMyOrders);
router.get('/:id', protect, orderController.getOrderById);

router.get('/', protect, authorizeAdmin, orderController.getAllOrders);
router.put('/:id/status', protect, authorizeAdmin, orderController.updateOrderStatus);

module.exports = router;