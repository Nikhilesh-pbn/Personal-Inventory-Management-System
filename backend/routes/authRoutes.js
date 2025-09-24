const express = require("express");
const router = express.Router();
const { signup, login } = require("../controllers/authController");
const {
  inputsValidators,
  verifyToken,
} = require(".././middlewares/authmiddleware");

router.post("/signup", inputsValidators, signup);
router.post("/verifyToken", verifyToken);
router.post("/login", inputsValidators, login);

module.exports = router;
