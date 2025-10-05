// const express = require("express");
// const router = express.Router();
// const db = require("../db");

// // Place an order
// router.post("/", async (req, res) => {
//   const { user_id, restaurant_id, items, cost } = req.body;
//   const [result] = await db.query(
//     "INSERT INTO orders (user_id, restaurant_id, items, cost, status, date) VALUES (?, ?, ?, ?, ?, ?)",
//     [user_id, restaurant_id, JSON.stringify(items), cost, "Pending", new Date()]
//   );
//   res.json({ message: "Order placed", orderId: result.insertId });
// });

// // Get orders for user
// router.get("/:userId", async (req, res) => {
//   const userId = req.params.userId;
//   const [orders] = await db.query("SELECT * FROM orders WHERE user_id=?", [userId]);
//   res.json(orders);
// });

// module.exports = router;
