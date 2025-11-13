const SubCategory = require('../models/subcategoryModel');

const createSubCategory = async (req, res) => {
  const sub = await SubCategory.create(req.body);
  res.status(201).json(sub);
};

const getSubCategories = async (req, res) => {
  const list = await SubCategory.find().populate('category');
  res.json(list);
};

const getByCategory = async (req, res) => {
  const list = await SubCategory.find({ category: req.params.categoryId });
  res.json(list);
};

const updateSubCategory = async (req, res) => {
  const sub = await SubCategory.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(sub);
};

const deleteSubCategory = async (req, res) => {
  await SubCategory.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};


module.exports = { createSubCategory, getSubCategories, getByCategory, updateSubCategory, deleteSubCategory };