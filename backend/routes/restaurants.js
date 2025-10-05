const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all restaurants
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM restaurants');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get restaurants by cuisine
router.get('/cuisine/:cuisine_id', async (req, res) => {
  const { cuisine_id } = req.params;
  try {
    const [rows] = await db.query(`
      SELECT r.* 
      FROM restaurants r
      JOIN restaurant_cuisines rc ON r.restaurants_id = rc.restaurant_id
      WHERE rc.cuisine_id = ?`, [cuisine_id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get restaurants by mealtype
router.get('/mealtype/:mealtype_id', async (req, res) => {
  const { mealtype_id } = req.params;
  try {
    const [rows] = await db.query(`
      SELECT r.* 
      FROM restaurants r
      JOIN restaurant_mealtypes rm ON r.restaurants_id = rm.restaurant_id
      WHERE rm.mealtype_id = ?`, [mealtype_id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
