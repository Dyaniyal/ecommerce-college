const express = require('express');
const router = express.Router();
const db = require('../config/database');

const requireAdmin = (req, res, next) => {
    if (!req.session.user || req.session.user.role !== 'admin') {
        return res.status(403).json({ error: 'Unauthorized' });
    }
    next();
};

router.get('/stats', requireAdmin, async (req, res) => {
    try {
        const [orders] = await db.query('SELECT COUNT(*) as count, SUM(total) as revenue FROM orders');
        const [users] = await db.query('SELECT COUNT(*) as count FROM users');
        const [messages] = await db.query('SELECT COUNT(*) as count FROM messages');
        
        res.json({
            orders: orders[0].count,
            revenue: orders[0].revenue || 0,
            users: users[0].count,
            messages: messages[0].count
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/orders', requireAdmin, async (req, res) => {
    try {
        const [orders] = await db.query('SELECT * FROM orders ORDER BY date DESC');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.put('/orders/:id', requireAdmin, async (req, res) => {
    const { status } = req.body;
    try {
        await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/users', requireAdmin, async (req, res) => {
    try {
        const [users] = await db.query('SELECT id, name, email, role, created_at FROM users');
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/messages', requireAdmin, async (req, res) => {
    try {
        const [messages] = await db.query('SELECT * FROM messages ORDER BY date DESC');
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
