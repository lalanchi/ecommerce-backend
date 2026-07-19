const orderModel = require('../models/orderModel');

const createOrder = async (userId, items, totalAmount) => {
  if (!Array.isArray(items) || items.length === 0) {
    const error = new Error('Cart is empty');
    error.statusCode = 400;
    throw error;
  }

  return orderModel.createOrder(userId, items, Number(totalAmount));
};

const getMyOrders = async (userId) => orderModel.getOrdersByUser(userId);

const getAllOrders = async () => orderModel.getAllOrders();

const updateOrderStatus = async (orderId, status) => {
  if (!orderId) {
    const error = new Error('Order id is required');
    error.statusCode = 400;
    throw error;
  }

  return orderModel.updateOrderStatus(orderId, status);
};

module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus };
