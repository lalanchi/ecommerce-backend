const db = require('../config/db');

const getAllCategories = async () => {
  const [rows] = await db.execute('SELECT * FROM categories ORDER BY id DESC');
  return rows;
};

const createCategory = async ({ name }) => {
  const [result] = await db.execute('INSERT INTO categories (name) VALUES (?)', [name]);
  return { id: result.insertId, name };
};

module.exports = { getAllCategories, createCategory };
