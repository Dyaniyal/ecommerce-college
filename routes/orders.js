const express = require('express');
const router = express.Router();
const db = require('../config/database');

router.post('/', async (req, res) => {
    const { cart, total, customerName } = req.body;
    const userId = req.session.user ? req.session.user.id : null;
    
    try {
        const orderId = Date.now().toString(36) + Math.random().toString(36).substr(2);
        
        await db.query(
            'INSERT INTO orders (id, user_id, customer_name, total, status) VALUES (?, ?, ?, ?, ?)',
            [orderId, userId, customerName, total, 'Pending']
        );

        for (const item of cart) {
            await db.query(
                'INSERT INTO order_items (order_id, product_id, quantity, price, color) VALUES (?, ?, ?, ?, ?)',
                [orderId, item.id, item.quantity, item.price, item.color || null]
            );
        }

        res.json({ success: true, orderId });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

router.get('/', async (req, res) => {
    try {
        const [orders] = await db.query('SELECT * FROM orders ORDER BY date DESC');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
