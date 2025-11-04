const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {
  getAllAdmin,
  getAdminById,
  getAdminByEmail,
  createAdmin,
} = require("../models/AdminModel");

const index = async (req, res) => {
  try {
    const data = await getAllAdmin();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const show = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await getAdminById(id);

    if (!data) {
      res.status(404).json({
        success: false,
        message: `Admin Dengan id: ${id} tidak ditemukan`,
      });
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await getAdminByEmail(email);

    if (!admin) {
      return res.status(401).json({
        success: false,
        error: "Email atau password salah",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        error: "Email atau password salah",
      });
    }

    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.json({
      success: true,
      message: "Login berhasil",
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        full_name: admin.full_name,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, err: err.message });
  }
};

const create = async (req, res) => {
  try {
    const { email, password, full_name } = req.body;

    const data = await createAdmin(email, password, full_name);

    res.status(201).json({
      success: true,
      message: "Admin berhasil dibuat",
      data: { id: data.insertId },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  index,
  show,
  login,
  create,
};
