const express = require("express");
const router = express.Router();

const { index, show, create } = require("../controllers/DepartmentController");
const { verifyToken } = require("../../middleware/auth");

router.get("/", index);
router.get("/:id", show);
router.post("/", verifyToken, create);

module.exports = router;
