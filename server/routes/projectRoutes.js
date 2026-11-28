const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

const projectController = require("../controllers/projectController");

// GET - Retrieve all projects
router.get("/", projectController.getAllProjects);

// GET - Retrieve a project by ID
router.get("/:id", projectController.getProjectById);

// POST - Create a new project
router.post("/", projectController.createProject);

// PUT - Update an existing project
router.put("/:id", projectController.updateProject);

// DELETE - Remove all projects
router.delete("/", projectController.deleteAllProjects);

// DELETE - Remove one project by ID
router.delete("/:id", projectController.deleteProject);

router.post("/", authMiddleware, projectController.createProject);
router.put("/:id", authMiddleware, projectController.updateProject);
router.delete("/:id", authMiddleware, projectController.deleteProject);
module.exports = router;