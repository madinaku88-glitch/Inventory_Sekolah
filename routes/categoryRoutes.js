const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET semua kategori
router.get("/", (req, res) => {
  db.query("SELECT * FROM categories", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// POST tambah kategori
router.post("/", (req, res) => {
  const { name } = req.body;

  db.query(
    "INSERT INTO categories (name) VALUES (?)",
    [name],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json({ error: "Database error" });
      } else {
        res.json({ message: "Kategori berhasil ditambahkan" });
      }
    }
  );
});

// UPDATE kategori
router.put("/:id", (req, res) => {
  const { name } = req.body;
  const id = req.params.id;

  db.query(
    "UPDATE categories SET name=? WHERE id=?",
    [name, id],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json({ error: "Database error" });
      } else {
        res.json({ message: "Kategori berhasil diupdate" });
      }
    }
  );
});

// DELETE kategori
router.delete("/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM categories WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json({ error: "Database error" });
      } else {
        res.json({ message: "Kategori berhasil dihapus" });
      }
    }
  );
});

module.exports = router;