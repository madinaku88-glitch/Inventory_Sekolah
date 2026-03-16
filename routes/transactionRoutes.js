const express = require("express");
const router = express.Router();
const db = require("../config/db");

// POST transaksi baru
router.post("/", (req, res) => {
  const { user_id, item_id, borrow_date, return_date, status } = req.body;

  const sql = `
    INSERT INTO transactions (user_id, item_id, borrow_date, return_date, status)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [user_id, item_id, borrow_date, return_date, status], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }
    res.json({ message: "Transaksi berhasil ditambahkan" });
  });
});

// GET riwayat transaksi (JOIN users & items)
router.get("/history", (req, res) => {
  const sql = `
    SELECT 
      transactions.id,
      users.name AS user,
      items.name AS item,
      transactions.borrow_date,
      transactions.return_date,
      transactions.status
    FROM transactions
    LEFT JOIN users ON transactions.user_id = users.id
    LEFT JOIN items ON transactions.item_id = items.id
  `;

  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json(err);
    } else {
      res.json(result);
    }
  });
});

// RETURN barang
router.put("/return/:id", (req, res) => {
  const id = req.params.id;
  const return_date = req.body.return_date;

  const sql = `
  UPDATE transactions
  SET return_date = ?, status = 'returned'
  WHERE id = ?
  `;

  db.query(sql, [return_date, id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }
    res.json({ message: "Barang berhasil dikembalikan" });
  });
});

module.exports = router;