const {
  getAllDepartment,
  getDepartmentById,
  createDepartment,
} = require("../models/DepartmentModel");

const index = async (req, res) => {
  try {
    const data = await getAllDepartment();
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
    const data = await getDepartmentById(id);

    if (!data) {
      res.status(404).json({
        success: false,
        message: `Department dengan id: ${id} tidak ditemukan`,
      });
    }
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const create = async (req, res) => {
  try {
    const { code, name } = req.body;
    const data = await createDepartment(code, name);
    res.status(201).json({
      success: true,
      message: "Department berhasil dibuat",
      data: { id: data.id },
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
  create,
};
