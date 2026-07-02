const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// 1. Database Connection Setup
const db = mysql.createConnection({
  host: "localhost",
  port: 3306,
  user: "root", // XAMPP default user
  password: "", // XAMPP default password (empty)
  database: "cafe_db",
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connect aagala boss:", err);
    return;
  }
  console.log("✅ MySQL Connected... App is Live!");
});
app.post("/api/place-order", (req, res) => {
  const { total } = req.body;
  const sql = "INSERT INTO orders (total_amount) VALUES (?)";

  db.query(sql, [total], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Order Success", id: result.insertId });
  });
});

// 2. API to Get All Products (Menu)
app.get("/api/products", (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) res.status(500).send(err);
    else res.json(results);
  });
});

// 3. API to Save New Order (Billing)
app.post("/api/place-order", (req, res) => {
  const { total, items } = req.body;
  const sql = "INSERT INTO orders (total_amount) VALUES (?)";

  db.query(sql, [total], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Order Saved!", orderId: result.insertId });
  });
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
// Order save panna puthiya API
app.post("/api/place-order", (req, res) => {
  const { total, items } = req.body;

  // orders table-la total amount-ah save panroam
  const sql = "INSERT INTO orders (total_amount) VALUES (?)";

  db.query(sql, [total], (err, result) => {
    if (err) {
      console.error("❌ Order save aagala:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({
      message: "✅ Order Saved Successfully!",
      orderId: result.insertId,
    });
  });
});
app.post("/api/place-order", (req, res) => {
  const { total } = req.body; // Frontend-la 'total' nu anupuroam
  console.log("Order vandhuruchu boss! Amount:", total); // Terminal-la check panna

  const sql = "INSERT INTO orders (total_amount) VALUES (?)";
  db.query(sql, [total], (err, result) => {
    if (err) {
      console.log("❌ DB Error:", err);
      return res.status(500).json(err);
    }
    res.json({ message: "Order Success" });
  });
});
app.post("/api/place-order", (req, res) => {
  const { total } = req.body; // Frontend-la 'total' nu anupuroam
  console.log("Order vandhuruchu boss! Amount:", total); // Terminal-la check panna

  const sql = "INSERT INTO orders (total_amount) VALUES (?)";
  db.query(sql, [total], (err, result) => {
    if (err) {
      console.log("❌ DB Error:", err);
      return res.status(500).json(err);
    }
    res.json({ message: "Order Success" });
  });
});
app.post("/api/place-order", (req, res) => {
  const { total } = req.body;

  // Terminal-la amount varudha nu check panna:
  console.log("💰 Received Order Total:", total);

  if (!total) {
    return res.status(400).json({ error: "Total amount miss aagudhu boss!" });
  }

  const sql = "INSERT INTO orders (total_amount) VALUES (?)";
  db.query(sql, [total], (err, result) => {
    if (err) {
      console.error("❌ Database Error:", err);
      return res.status(500).json({ error: "DB-la save aagala!" });
    }
    console.log("✅ Order saved in DB with ID:", result.insertId);
    res.json({ message: "Success", id: result.insertId });
  });
});
app.post("/api/place-order", (req, res) => {
  const { total } = req.body; // Frontend-la 'total' nu anupuroam
  console.log("Order vandhuruchu boss! Amount:", total); // Terminal-la check panna

  const sql = "INSERT INTO orders (total_amount) VALUES (?)";
  db.query(sql, [total], (err, result) => {
    if (err) {
      console.log("❌ DB Error:", err);
      return res.status(500).json(err);
    }
    res.json({ message: "Order Success" });
  });
});
app.post("/api/place-order", (req, res) => {
  const { total } = req.body;

  // Terminal-la amount varudha nu check panna:
  console.log("💰 Received Order Total:", total);

  if (!total) {
    return res.status(400).json({ error: "Total amount miss aagudhu boss!" });
  }

  const sql = "INSERT INTO orders (total_amount) VALUES (?)";
  db.query(sql, [total], (err, result) => {
    if (err) {
      console.error("❌ Database Error:", err);
      return res.status(500).json({ error: "DB-la save aagala!" });
    }
    console.log("✅ Order saved in DB with ID:", result.insertId);
    res.json({ message: "Success", id: result.insertId });
  });
});
