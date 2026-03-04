const express = require('express');
const router = express.Router();
const db = require('../config/database');

router.get('/', async (req, res) => {
    try {
        const [products] = await db.query('SELECT * FROM products');
        const formatted = products.map(p => ({
            ...p,
            colors: JSON.parse(p.colors)
        }));
        res.json(formatted);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const [products] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
        if (products.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        const product = { ...products[0], colors: JSON.parse(products[0].colors) };
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
