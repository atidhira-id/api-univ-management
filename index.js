const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ message: "University API is running!" });
});

// Route Auth (login)
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// Route untuk admins
const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admins", adminRoutes);

// Route untuk Department
const departmentRoutes = require("./routes/departmentRoutes");
app.use("/api/departments", departmentRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server berjalan pada port ${PORT}`);
});
