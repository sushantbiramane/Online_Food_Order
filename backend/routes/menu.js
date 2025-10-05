const express = require('express');
const router = express.Router();
const db = require('../db');

// Get menu items
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM menu');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get menu by restaurant
router.get('/restaurant/:restaurant_id', async (req, res) => {
  const { restaurant_id } = req.params;
  try {
    const [rows] = await db.query('SELECT * FROM menu WHERE restaurant_id = ?', [restaurant_id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
