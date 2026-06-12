const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', productController.getAllProducts);
router.get('/my-products', protect, productController.getMyProducts);
router.get('/create', protect, productController.getProductForm);
router.post('/create', protect, productController.createProduct);
router.get('/:id', productController.getProductById);

module.exports = router;
