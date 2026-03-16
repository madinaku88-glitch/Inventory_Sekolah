const express = require("express");
const router = express.Router();
const db = require("../config/db");
const multer = require("multer");

// KONFIGURASI UPLOAD
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage: storage });

// GET items
router.get("/", (req, res) => {
  db.query("SELECT * FROM items", (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// POST items + upload foto
router.post("/", upload.single("photo"), (req, res) => {
  const { name, category_id, stock } = req.body;
  const photo = req.file.filename;

  db.query(
    "INSERT INTO items (name, category_id, stock, photo) VALUES (?, ?, ?, ?)",
    [name, category_id, stock, photo],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({ message: "Barang berhasil ditambahkan" });
    }
  );
});

// SEARCH barang
router.get("/search", (req, res) => {
  const name = req.query.name;

  db.query(
    "SELECT * FROM items WHERE name LIKE ?",
    [`%${name}%`],
    (err, result) => {
      if (err) throw err;
      res.json(result);
    }
  );
});

// ITEMS dengan category
router.get("/with-category", (req, res) => {
  db.query(
    `SELECT items.id, items.name, items.stock, items.photo,
     categories.name AS category
     FROM items
     JOIN categories ON items.category_id = categories.id`,
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }
      res.json(result);
    }
  );
});

// UPDATE items
router.put("/:id", (req, res) => {
  const { name, category_id, stock, photo } = req.body;
  const id = req.params.id;

  db.query(
    "UPDATE items SET name=?, category_id=?, stock=?, photo=? WHERE id=?",
    [name, category_id, stock, photo, id],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }
      res.json({ message: "Barang berhasil diupdate" });
    }
  );
});

module.exports = router;