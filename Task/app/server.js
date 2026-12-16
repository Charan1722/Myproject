
const express = require("express");
require("dotenv").config();

const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to TaskFlow API",
        status: "Running"
    });
});

// Health check endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        application: "TaskFlow"
    });
});

// Server configuration
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`TaskFlow server running on port ${PORT}`);
});
