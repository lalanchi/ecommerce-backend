const cartModel = require('../models/cartModel');

const getCart = async (userId) => cartModel.getCartWithItems(userId);

const addItem = async (userId, productId, quantity) => {
  if (!productId || !quantity || Number(quantity) <= 0) {
    const error = new Error('Valid productId and quantity are required');
    error.statusCode = 400;
    throw error;
  }

  return cartModel.addItemToCart(userId, productId, Number(quantity));
};

const updateItemQuantity = async (userId, productId, quantity) => {
  if (!productId) {
    const error = new Error('Product id is required');
    error.statusCode = 400;
    throw error;
  }

  return cartModel.updateCartItemQuantity(userId, productId, Number(quantity));
};

const removeItem = async (userId, productId) => {
  if (!productId) {
    const error = new Error('Product id is required');
    error.statusCode = 400;
    throw error;
  }

  return cartModel.removeCartItem(userId, productId);
};

const clearCart = async (userId) => cartModel.clearCart(userId);

module.exports = { getCart, addItem, updateItemQuantity, removeItem, clearCart };
