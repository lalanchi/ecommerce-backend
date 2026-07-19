const express = require('express');
const orderController = require('../controllers/orderController');
const { authenticate } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/role');
const router = express.Router();

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Create an order from cart
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [items, total_amount]
 *             properties:
 *               items:
 *                 type: array
 *               total_amount:
 *                 type: number
 *     responses:
 *       201:
 *         description: Order created successfully
 */
router.post('/', authenticate, orderController.createOrder);

/**
 * @swagger
 * /orders/my:
 *   get:
 *     summary: Get my orders
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Orders retrieved successfully
 */
router.get('/my', authenticate, orderController.getMyOrders);

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: Get all orders (admin only)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All orders retrieved successfully
 */
router.get('/', authenticate, authorizeRoles('admin'), orderController.getAllOrders);

/**
 * @swagger
 * /orders/{orderId}/status:
 *   put:
 *     summary: Update order status (admin only)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Order status updated successfully
 */
router.put('/:orderId/status', authenticate, authorizeRoles('admin'), orderController.updateOrderStatus);

module.exports = router;
