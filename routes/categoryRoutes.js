const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.get('/', protect, categoryController.getCategories);
router.post('/', protect, authorize('admin'), categoryController.createCategory);
router.post('/delete/:id', protect, authorize('admin'), categoryController.deleteCategory);

module.exports = router;
