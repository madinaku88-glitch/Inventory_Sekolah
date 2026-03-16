const db = require("../config/db");

// GET semua kategori
exports.getCategories = (req, res) => {
  db.query("SELECT * FROM categories", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
};

// POST kategori
exports.createCategory = (req, res) => {
  const { name } = req.body;

  db.query("INSERT INTO categories (name) VALUES (?)", [name], (err, result) => {
    if (err) return res.json(err);
    res.json({ message: "Kategori berhasil ditambahkan" });
  });
};

// UPDATE kategori
exports.updateCategory = (req, res) => {
  const { name } = req.body;
  const id = req.params.id;

  db.query(
    "UPDATE categories SET name=? WHERE id=?",
    [name, id],
    (err, result) => {
      if (err) return res.json(err);
      res.json({ message: "Kategori berhasil diupdate" });
    }
  );
};

// DELETE kategori
exports.deleteCategory = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM categories WHERE id=?", [id], (err, result) => {
    if (err) return res.json(err);
    res.json({ message: "Kategori berhasil dihapus" });
  });
};