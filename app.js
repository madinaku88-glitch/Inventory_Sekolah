const express = require("express");
const db = require("./config/db");

const app = express();
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

const categoryRoutes = require("./routes/categoryRoutes");
app.use("/categories", categoryRoutes);

const itemRoutes = require("./routes/itemRoutes");
app.use("/items", itemRoutes);

const transactionRoutes = require("./routes/transactionRoutes");
app.use("/transactions", transactionRoutes);

app.get("/", (req, res) => {
  res.send("API Inventory Sekolah");
});

app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});