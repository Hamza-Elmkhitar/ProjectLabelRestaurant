const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all orders
router.get("/", (req, res) => {
  db.query("SELECT * FROM orders ORDER BY id DESC", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// ADD order
router.post("/", (req, res) => {
  const { customer, table, details, status } = req.body;

  const sql = "INSERT INTO orders (customer_name, table_number, order_details, status) VALUES (?, ?, ?, ?)";
  
  db.query(sql, [customer, table, details, status], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Order added successfully" });
  });
});

// UPDATE order
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { customer, table, details, status } = req.body;

  const sql = "UPDATE orders SET customer_name=?, table_number=?, order_details=?, status=? WHERE id=?";
  
  db.query(sql, [customer, table, details, status, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Order updated successfully" });
  });
});

// DELETE order
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM orders WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Order deleted successfully" });
  });
});

module.exports = router;
