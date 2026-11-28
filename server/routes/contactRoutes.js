const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();

const contactController = require("../controllers/contactController");

// GET all contacts
router.get("/", contactController.getAllContacts);

// GET contact by ID
router.get("/:id", contactController.getContactById);

// POST new contact
router.post("/", contactController.createContact);

// PUT update contact
router.put("/:id", contactController.updateContact);

// DELETE all contacts
router.delete("/", contactController.deleteAllContacts);

// DELETE contact by ID
router.delete("/:id", contactController.deleteContact);

// Export router
module.exports = router;