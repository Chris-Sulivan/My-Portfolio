const Qualification = require("../models/qualification");

// GET - Retrieve all qualifications
exports.getAllQualifications = async (req, res) => {
    try {
        const qualifications = await Qualification.find();
        res.status(200).json(qualifications);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve qualifications.",
            error: error.message
        });
    }
};

// GET - Retrieve a qualification by ID
exports.getQualificationById = async (req, res) => {
    try {
        const qualification = await Qualification.findById(req.params.id);

        if (!qualification) {
            return res.status(404).json({
                message: "Qualification not found."
            });
        }

        res.status(200).json(qualification);
    } catch (error) {
        res.status(400).json({
            message: "Invalid qualification ID.",
            error: error.message
        });
    }
};

// POST - Create a new qualification
exports.createQualification = async (req, res) => {
    try {
        const qualification = new Qualification(req.body);
        const savedQualification = await qualification.save();

        res.status(201).json({
            message: "Qualification created successfully.",
            qualification: savedQualification
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to create qualification.",
            error: error.message
        });
    }
};

// PUT - Update a qualification
exports.updateQualification = async (req, res) => {
    try {
        const qualification = await Qualification.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!qualification) {
            return res.status(404).json({
                message: "Qualification not found."
            });
        }

        res.status(200).json({
            message: "Qualification updated successfully.",
            qualification
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to update qualification.",
            error: error.message
        });
    }
};

// DELETE - Remove one qualification
exports.deleteQualification = async (req, res) => {
    try {
        const qualification = await Qualification.findByIdAndDelete(
            req.params.id
        );

        if (!qualification) {
            return res.status(404).json({
                message: "Qualification not found."
            });
        }

        res.status(200).json({
            message: "Qualification deleted successfully."
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to delete qualification.",
            error: error.message
        });
    }
};

// DELETE - Remove all qualifications
exports.deleteAllQualifications = async (req, res) => {
    try {
        const result = await Qualification.deleteMany({});

        res.status(200).json({
            message: "All qualifications deleted successfully.",
            deletedCount: result.deletedCount
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete qualifications.",
            error: error.message
        });
    }
};