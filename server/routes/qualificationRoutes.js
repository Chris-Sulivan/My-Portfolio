const express = require("express");
const router = express.Router();

const qualificationController = require("../controllers/qualificationController");

// GET - Retrieve all qualifications
router.get("/", qualificationController.getAllQualifications);

// GET - Retrieve a qualification by ID
router.get("/:id", qualificationController.getQualificationById);

// POST - Create a qualification
router.post("/", qualificationController.createQualification);

// PUT - Update a qualification
router.put("/:id", qualificationController.updateQualification);

// DELETE - Remove all qualifications
router.delete("/", qualificationController.deleteAllQualifications);

// DELETE - Remove a qualification by ID
router.delete("/:id", qualificationController.deleteQualification);

module.exports = router;