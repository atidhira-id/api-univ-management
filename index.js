const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ message: "University API sedang berjalan!" });
});

// Route untuk admins
const adminRoutes = require("./app/routes/AdminRoute");
app.use("/api/admins", adminRoutes);

// Route untuk Department
const departmentRoutes = require("./app/routes/DepartmentRoute");
app.use("/api/departments", departmentRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server berjalan pada port ${PORT}`);
});
