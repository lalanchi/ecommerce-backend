const db = require('../config/db');

const createOrder = async (userId, items, totalAmount) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const [orderResult] = await connection.execute(
      'INSERT INTO orders (user_id, total_amount, status) VALUES (?, ?, ?)',
      [userId, totalAmount, 'pending']
    );

    const orderId = orderResult.insertId;

    for (const item of items) {
      await connection.execute(
        'INSERT INTO order_items (order_id, product_id, quantity, price_at_time) VALUES (?, ?, ?, ?)',
        [orderId, item.product_id, item.quantity, item.price_at_time || item.price || 0]
      );
    }

    await connection.execute('DELETE FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE user_id = ?)', [userId]);

    await connection.commit();

    return { id: orderId, user_id: userId, total_amount: totalAmount, status: 'pending' };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

const getOrdersByUser = async (userId) => {
  const [rows] = await db.execute(
    `SELECT o.id, o.total_amount, o.status, o.created_at, oi.product_id, oi.quantity, oi.price_at_time, p.name
     FROM orders o
     LEFT JOIN order_items oi ON oi.order_id = o.id
     LEFT JOIN products p ON p.id = oi.product_id
     WHERE o.user_id = ?
     ORDER BY o.created_at DESC, oi.id ASC`,
    [userId]
  );
  return rows;
};

const getAllOrders = async () => {
  const [rows] = await db.execute(
    `SELECT o.id, o.user_id, o.total_amount, o.status, o.created_at, oi.product_id, oi.quantity, oi.price_at_time, p.name
     FROM orders o
     LEFT JOIN order_items oi ON oi.order_id = o.id
     LEFT JOIN products p ON p.id = oi.product_id
     ORDER BY o.created_at DESC, oi.id ASC`
  );
  return rows;
};

const updateOrderStatus = async (orderId, status) => {
  await db.execute('UPDATE orders SET status = ? WHERE id = ?', [status, orderId]);
  const [rows] = await db.execute('SELECT * FROM orders WHERE id = ?', [orderId]);
  return rows[0];
};

module.exports = { createOrder, getOrdersByUser, getAllOrders, updateOrderStatus };
