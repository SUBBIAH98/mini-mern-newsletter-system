const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

// Joi validations
const {
  validateRegister,
  validateLogin
} = require("../validations/authValidation");

/**
 * POST /auth/register
 * Register new user
 */
router.post("/register", validateRegister, authController.register);

/**
 * POST /auth/login
 * Login user and get JWT
 */
router.post("/login", validateLogin, authController.login);

module.exports = router;
