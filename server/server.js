const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Import Routes
const contactRoutes = require("./routes/contactRoutes");
const projectRoutes = require("./routes/projectRoutes");
const qualificationRoutes = require("./routes/qualificationRoutes");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");


// Import Authentication Middleware
const authMiddleware = require("./middleware/authMiddleware");

// Initialize Express
const app = express();

// Server Port
const PORT = process.env.PORT || 3000;

// ===============================
// MIDDLEWARE
// ===============================

// Parse incoming JSON requests
// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// ===============================
// HOME ROUTE
// ===============================

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to My Portfolio application."
    });
});

// ===============================
// TEST ROUTE
// ===============================

app.get("/test", (req, res) => {
    res.status(200).json({
        message: "Backend routing is working!",
        status: "success"
    });
});

// ===============================
// AUTHENTICATION ROUTES
// ===============================

// Public login endpoint
app.use("/api/auth", authRoutes);

// ===============================
// PROTECTED API ROUTES
// ===============================

// Contacts API
app.use("/api/contacts", contactRoutes);

app.use("/api/projects", projectRoutes);
app.use("/api/qualifications", qualificationRoutes);

// ===============================
// USERS API
// ===============================

// Temporarily unprotected for local CRUD testing.
// Must be secured before deployment.
app.use("/api/users", authMiddleware, userRoutes);

// ===============================
// 404 ERROR HANDLING
// ===============================

app.use((req, res) => {
    res.status(404).json({
        message: "API endpoint not found.",
        method: req.method,
        path: req.originalUrl
    });
});

// ===============================
// GLOBAL ERROR HANDLING
// ===============================

app.use((err, req, res, next) => {
    console.error("Server error:", err);

    res.status(500).json({
        message: "An internal server error occurred."
    });
});

// ===============================
// MONGODB CONNECTION
// ===============================

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        // Start Express Server
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`API available at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    });

