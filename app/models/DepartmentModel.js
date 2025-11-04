const db = require("../../config/database");

const getAllDepartment = async () => {
  try {
    const [departments] = await db.query("SELECT * FROM departments");
    return departments;
  } catch (err) {
    throw new Error(err.message);
  }
};

const getDepartmentById = async (id) => {
  try {
    const [departments] = await db.query(
      "SELECT * FROM departments WHERE id = ?",
      [id]
    );

    return departments[0];
  } catch (err) {
    throw new Error(err.message);
  }
};

const createDepartment = async (code, name) => {
  try {
    const [result] = await db.query(
      "INSERT INTO departments (code, name) VALUES (?, ?)",
      [code, name]
    );

    return { id: result.insertId };
  } catch (err) {
    throw new Error(err.message);
  }
};

module.exports = {
  getAllDepartment,
  getDepartmentById,
  createDepartment,
};
