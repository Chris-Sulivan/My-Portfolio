const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

// GET - Retrieve all users
router.get("/", userController.getAllUsers);

// GET - Retrieve a user by ID
router.get("/:id", userController.getUserById);

// POST - Create a new user
router.post("/", userController.createUser);

// PUT - Update a user
router.put("/:id", userController.updateUser);

// DELETE - Remove all users
router.delete("/", userController.deleteAllUsers);

// DELETE - Remove a user by ID
router.delete("/:id", userController.deleteUser);

module.exports = router;