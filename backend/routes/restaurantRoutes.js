// const express = require("express");
// const router = express.Router();
// const db = require("../db");

// // Get all restaurants
// router.get("/", async (req, res) => {
//   const [restaurants] = await db.query("SELECT * FROM restaurants");
//   res.json(restaurants);
// });

// // Get single restaurant with menu
// router.get("/:id", async (req, res) => {
//   const id = req.params.id;
//   const [restaurant] = await db.query("SELECT * FROM restaurants WHERE id=?", [id]);
//   const [menu] = awaita db.query("SELECT * FROM menu_items WHERE restaurant_id=?", [id]);
//   res.json({ ...restaurant[0], menu });
// });

// module.exports = router;
