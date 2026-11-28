const User = require("../models/user");
const bcrypt = require("bcrypt");

// GET - Retrieve all users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve users.",
            error: error.message
        });
    }
};

// GET - Retrieve a user by ID
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({
            message: "Invalid user ID.",
            error: error.message
        });
    }
};

// POST - Create a new user
exports.createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || typeof password !== "string" || password.length < 8) {
            return res.status(400).json({
                message: "Name, email, and a password of at least 8 characters are required."
            });
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: "A user with this email already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: "User created successfully.",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                created: user.created,
                updated: user.updated
            }
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to create user.",
            error: error.message
        });
    }
};

// PUT - Update a user
exports.updateUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const updates = {};

        if (name !== undefined) updates.name = name;
        if (email !== undefined) updates.email = email;

        if (password !== undefined) {
            if (typeof password !== "string" || password.length < 8) {
                return res.status(400).json({
                    message: "Password must contain at least 8 characters."
                });
            }

            updates.password = await bcrypt.hash(password, 12);
        }

        updates.updated = new Date();

        const user = await User.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        res.status(200).json({
            message: "User updated successfully.",
            user
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to update user.",
            error: error.message
        });
    }
};

// DELETE - Remove one user
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        res.status(200).json({
            message: "User deleted successfully."
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to delete user.",
            error: error.message
        });
    }
};

// DELETE - Remove all users
exports.deleteAllUsers = async (req, res) => {
    try {
        const result = await User.deleteMany({});

        res.status(200).json({
            message: "All users deleted successfully.",
            deletedCount: result.deletedCount
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete users.",
            error: error.message
        });
    }
};