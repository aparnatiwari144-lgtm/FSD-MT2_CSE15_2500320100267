
const express = require('express');
const router = express.Router();

const Order = require('../models/Order');
const Product = require('../models/Product');

// GET all orders
router.get('/', async (req, res) => {
    try {
        const orders = await Order.find().populate('products');
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET single order
router.get('/:id', async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('products');

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// CREATE order
router.post('/', async (req, res) => {
    try {
        const { userName, products } = req.body;

        if (!userName || !products) {
            return res.status(400).json({
                message: 'userName and products are required'
            });
        }

        // Check product availability
        const product = await Product.findById(products);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        if (product.stock < 1) {
            return res.status(400).json({
                message: 'Product out of stock'
            });
        }

        // Calculate total amount
        const totalAmount = product.price;

        // Create order
        const order = new Order({
            userName,
            products,
            totalAmount
        });

        const savedOrder = await order.save();

        // Reduce product stock
        product.stock -= 1;
        await product.save();

        res.status(201).json(savedOrder);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE order
router.put('/:id', async (req, res) => {
    try {
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        res.status(200).json(updatedOrder);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE order
router.delete('/:id', async (req, res) => {
    try {
        const deletedOrder = await Order.findByIdAndDelete(req.params.id);

        if (!deletedOrder) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        res.status(200).json({
            message: 'Order deleted successfully'
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
