const express = require("express");
const router = express.Router();
const db = require("../config/database");
const { verifyToken } = require("../middleware/auth");

router.get("/", async (req, res) => {
  try {
    const [departments] = await db.query("SELECT * FROM departments");
    res.json({ success: true, data: departments });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const [departments] = await db.query(
      "SELECT * FROM departments WHERE id = ?",
      [req.params.id]
    );

    if (departments.length === 0) {
      return res
        .status(404)
        .json({ success: false, error: "Department tidak ditemukan" });
    }

    res.json({ success: true, data: departments[0] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post("/", verifyToken, async (req, res) => {
  try {
    const { code, name } = req.body;

    const [result] = await db.query(
      "INSERT INTO departments (code, name) VALUES (?, ?)",
      [code, name]
    );

    res.status(201).json({
      success: true,
      message: "Department berhasil dibuat",
      data: { id: result.insertId },
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

router.put("/:id", verifyToken, async (req, res) => {
  try {
    const { code, name } = req.body;

    const [result] = await db.query(
      "UPDATE departments SET code = ?, name = ? WHERE id = ?",
      [code, name, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ success: false, error: "Department tidak ditemukan" });
    }

    res.json({ success: true, message: "Department berhasil diupdate" });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM departments WHERE id = ?", [
      req.params.id,
    ]);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ success: false, error: "Department tidak ditemukan" });
    }

    res.json({ success: true, message: "Department berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
