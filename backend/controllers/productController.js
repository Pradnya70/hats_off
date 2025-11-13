const Product = require('../models/productModel');

const createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
};

const getProducts = async (req, res) => {
  const list = await Product.find().populate('category subcategory');
  res.json(list);
};

const updateProduct = async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted' });
};

module.exports = { createProduct, getProducts, updateProduct, deleteProduct };