const categoryModel = require('../models/categoryModel');

const getCategories = async () => categoryModel.getAllCategories();

const createCategory = async (data) => {
  if (!data?.name || !data.name.trim()) {
    const error = new Error('Category name is required');
    error.statusCode = 400;
    throw error;
  }

  return categoryModel.createCategory({ name: data.name.trim() });
};

module.exports = { getCategories, createCategory };
