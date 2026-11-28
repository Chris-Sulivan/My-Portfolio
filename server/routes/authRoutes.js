const express = require("express");
const router = express.Router();

// Import Authentication Controller
const authController = require("../controllers/authController");

// ===============================
// AUTHENTICATION ROUTES
// ===============================

// POST - Login user and generate JWT token
router.post("/login", authController.login);

// Export Router
module.exports = router;