const express = require("express");
const router = express.Router();

const {
  index,
  show,
  login,
  create,
} = require("../controllers/AdminController");

router.get("/", index);
router.get("/:id", show);
router.post("/", create);
router.post("/login", login);

module.exports = router;
