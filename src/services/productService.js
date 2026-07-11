const productModel = require('../models/productModel');

const getProducts = async () => productModel.getAllProducts();

const createProduct = async (data) => {
  if (!data.name || !data.price) {
    const error = new Error('Name and price are required');
    error.statusCode = 400;
    throw error;
  }
  return productModel.createProduct(data);
};

module.exports = { getProducts, createProduct };
