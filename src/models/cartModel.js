const db = require('../config/db');

const getOrCreateCart = async (userId) => {
  const [existingCarts] = await db.execute('SELECT * FROM carts WHERE user_id = ?', [userId]);
  if (existingCarts[0]) {
    return existingCarts[0];
  }

  const [result] = await db.execute('INSERT INTO carts (user_id) VALUES (?)', [userId]);
  return { id: result.insertId, user_id: userId };
};

const getCartWithItems = async (userId) => {
  const cart = await getOrCreateCart(userId);
  const [rows] = await db.execute(
    `SELECT ci.id, ci.product_id, ci.quantity, ci.price_at_time, p.name, p.price
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.cart_id = ?
     ORDER BY ci.id ASC`,
    [cart.id]
  );

  const totalAmount = rows.reduce((sum, item) => {
    const price = Number(item.price_at_time || item.price || 0);
    return sum + price * item.quantity;
  }, 0);

  return {
    id: cart.id,
    user_id: userId,
    items: rows,
    total_amount: Number(totalAmount.toFixed(2)),
  };
};

const addItemToCart = async (userId, productId, quantity) => {
  const cart = await getOrCreateCart(userId);
  const [productRows] = await db.execute('SELECT id, price FROM products WHERE id = ?', [productId]);

  if (!productRows[0]) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  const [existingRows] = await db.execute('SELECT * FROM cart_items WHERE cart_id = ? AND product_id = ?', [cart.id, productId]);

  if (existingRows[0]) {
    await db.execute(
      'UPDATE cart_items SET quantity = quantity + ?, price_at_time = ? WHERE cart_id = ? AND product_id = ?',
      [quantity, productRows[0].price, cart.id, productId]
    );
  } else {
    await db.execute(
      'INSERT INTO cart_items (cart_id, product_id, quantity, price_at_time) VALUES (?, ?, ?, ?)',
      [cart.id, productId, quantity, productRows[0].price]
    );
  }

  return getCartWithItems(userId);
};

const updateCartItemQuantity = async (userId, productId, quantity) => {
  const cart = await getOrCreateCart(userId);

  if (quantity <= 0) {
    await db.execute('DELETE FROM cart_items WHERE cart_id = ? AND product_id = ?', [cart.id, productId]);
    return getCartWithItems(userId);
  }

  await db.execute('UPDATE cart_items SET quantity = ? WHERE cart_id = ? AND product_id = ?', [quantity, cart.id, productId]);
  return getCartWithItems(userId);
};

const removeCartItem = async (userId, productId) => {
  const cart = await getOrCreateCart(userId);
  await db.execute('DELETE FROM cart_items WHERE cart_id = ? AND product_id = ?', [cart.id, productId]);
  return getCartWithItems(userId);
};

const clearCart = async (userId) => {
  const cart = await getOrCreateCart(userId);
  await db.execute('DELETE FROM cart_items WHERE cart_id = ?', [cart.id]);
  return getCartWithItems(userId);
};

module.exports = { getCartWithItems, addItemToCart, updateCartItemQuantity, removeCartItem, clearCart };
