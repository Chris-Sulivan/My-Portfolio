const Project = require("../models/project");

// GET - Retrieve all projects
exports.getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find();
        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve projects.",
            error: error.message
        });
    }
};

// GET - Retrieve a project by ID
exports.getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        res.status(200).json(project);
    } catch (error) {
        res.status(400).json({
            message: "Invalid project ID.",
            error: error.message
        });
    }
};

// POST - Create a new project
exports.createProject = async (req, res) => {
    try {
        const project = new Project(req.body);
        const savedProject = await project.save();

        res.status(201).json({
            message: "Project created successfully.",
            project: savedProject
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to create project.",
            error: error.message
        });
    }
};

// PUT - Update an existing project
exports.updateProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        res.status(200).json({
            message: "Project updated successfully.",
            project
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to update project.",
            error: error.message
        });
    }
};

// DELETE - Remove one project
exports.deleteProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);

        if (!project) {
            return res.status(404).json({
                message: "Project not found."
            });
        }

        res.status(200).json({
            message: "Project deleted successfully."
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to delete project.",
            error: error.message
        });
    }
};

// DELETE - Remove all projects
exports.deleteAllProjects = async (req, res) => {
    try {
        const result = await Project.deleteMany({});

        res.status(200).json({
            message: "All projects deleted successfully.",
            deletedCount: result.deletedCount
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete projects.",
            error: error.message
        });
    }
};