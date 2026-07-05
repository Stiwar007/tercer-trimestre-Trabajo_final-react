const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { protect } = require('../middlewares/auth.middleware');
const { authorizeAdmin } = require('../middlewares/role.middleware');

router.get('/', productController.getProducts);
router.get('/:id', productController.getProductById);

router.post('/', protect, authorizeAdmin, productController.createProduct);
router.put('/:id', protect, authorizeAdmin, productController.updateProduct);
router.delete('/:id', protect, authorizeAdmin, productController.deleteProduct);

module.exports = router;