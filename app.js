// app.js
const express = require("express");
const db = require("./db");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// =====================
// ROUTES
// =====================

// Trang chủ - hiển thị tất cả ghi chú
app.get("/", async (req, res) => {
  try {
    const [notes] = await db.query(
      "SELECT * FROM notes ORDER BY created_at DESC",
    );
    res.render("index", { notes, message: null });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server");
  }
});

// Thêm ghi chú mới
app.post("/add", async (req, res) => {
  const { title, content } = req.body;
  if (!title || title.trim() === "") {
    return res.redirect("/");
  }
  try {
    await db.query("INSERT INTO notes (title, content) VALUES (?, ?)", [
      title.trim(),
      content ? content.trim() : "",
    ]);
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi khi thêm ghi chú");
  }
});

// Xóa ghi chú
app.post("/delete/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM notes WHERE id = ?", [req.params.id]);
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi khi xóa ghi chú");
  }
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});
