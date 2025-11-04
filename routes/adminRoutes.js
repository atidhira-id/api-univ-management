const express = require("express");
const router = express.Router();
const db = require("../config/database");
const bcrypt = require("bcrypt");

// Mengambil semua user admin
router.get("/", async (req, res) => {
  try {
    const [admins] = await db.query(
      "SELECT id, email, full_name, created_at FROM admins"
    );
    res.json({ success: true, data: admins });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Mengambil admin berdasarkan id
router.get("/:id", async (req, res) => {
  try {
    const [admins] = await db.query(
      "SELECT id, email, full_name, created_at FROM admins WHERE id = ?",
      [req.params.id]
    );

    if (admins.length === 0) {
      return res
        .status(404)
        .json({ success: false, error: "Admin tidak ditemukan" });
    }

    res.json({ success: true, data: admins[0] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});``

// Membuat admin baru
router.post("/", async (req, res) => {
  try {
    const { email, password, full_name } = req.body;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      "INSERT INTO admins (email, password, full_name) VALUES (?, ?, ?)",
      [email, hashedPassword, full_name]
    );

    res.status(201).json({
      success: true,
      message: "Admin berhasil dibuat",
      data: { id: result.insertId },
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Update data admin berdasarkan id
router.put("/:id", async (req, res) => {
  try {
    const { email, full_name } = req.body;

    const [result] = await db.query(
      "UPDATE admins SET email = ?, full_name = ? WHERE id = ?",
      [email, full_name, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ success: false, error: "Admin tidak ditemukan" });
    }

    res.json({ success: true, message: "Admin berhasil diupdate" });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// Menghapus data admin berdasarkan id
router.delete("/:id", async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM admins WHERE id = ?", [
      req.params.id,
    ]);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ success: false, error: "Admin tidak ditemukan" });
    }

    res.json({ success: true, message: "Admin berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
