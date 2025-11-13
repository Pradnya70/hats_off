const express = require('express');
const { createSubCategory, getSubCategories, getByCategory, updateSubCategory, deleteSubCategory } = require('../controllers/subcategoryController');
const auth = require('../middelware/auth');
const router = express.Router();

router.post('/', auth, createSubCategory);
router.get('/', getSubCategories);
router.get('/by-category/:categoryId', getByCategory);
router.put('/:id', auth, updateSubCategory);
router.delete('/:id', auth, deleteSubCategory);

module.exports = router;
