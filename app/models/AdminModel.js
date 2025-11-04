const db = require("../../config/database");
const bcrypt = require("bcrypt");

const getAllAdmin = async () => {
  try {
    const [admins] = await db.query(
      "SELECT id, email, full_name, created_at FROM admins"
    );
    return admins;
  } catch (err) {
    throw new Error(err.message);
  }
};

const getAdminById = async (id) => {
  try {
    const [admins] = await db.query(
      "SELECT id, email, full_name, created_at FROM admins WHERE id = ?",
      [id]
    );

    return admins[0];
  } catch (err) {
    throw new Error(err.message);
  }
};

const getAdminByEmail = async (email) => {
  try {
    const [admins] = await db.query("SELECT * FROM admins WHERE email = ?", [
      email,
    ]);
    return admins[0];
  } catch (err) {
    throw new Error(err.message);
  }
};

const createAdmin = async (email, password, full_name) => {
  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      "INSERT INTO admins (email, password, full_name) VALUES (?, ?, ?)",
      [email, hashedPassword, full_name]
    );

    return { id: result.insertId };
  } catch (err) {
    throw new Error(err.message);
  }
};

module.exports = {
  getAllAdmin,
  getAdminById,
  getAdminByEmail,
  createAdmin,
};
