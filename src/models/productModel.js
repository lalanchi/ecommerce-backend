const db = require('../config/db');

const getAllProducts = async () => {
  const [rows] = await db.execute('SELECT * FROM products');
  return rows;
};

const createProduct = async ({ name, description, price, stock, category_id }) => {
  const [result] = await db.execute(
    'INSERT INTO products (name, description, price, stock, category_id) VALUES (?, ?, ?, ?, ?)',
    [name, description, price, stock, category_id]
  );
  return { id: result.insertId, name, description, price, stock, category_id };
};

module.exports = { getAllProducts, createProduct };
