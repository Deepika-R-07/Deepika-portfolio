console.log("CORRECT SERVER.JS FILE IS RUNNING");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

// Import MongoDB Models
const Project = require("./models/Project");
const Contact = require("./models/Contact");

// Create Express Application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    res.send("Deepika Portfolio Backend is Running!");
});

// Check Server Route
app.get("/check", (req, res) => {
    res.send("Correct Deepika Portfolio Server!");
});

// GET - Display All Projects
app.get("/api/projects", async (req, res) => {
    try {
        const projects = await Project.find();

        res.status(200).json(projects);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching projects",
            error: error.message
        });
    }
});

// POST - Add New Project
app.post("/api/projects", async (req, res) => {
    try {
        const project = new Project(req.body);

        const savedProject = await project.save();

        res.status(201).json({
            message: "Project added successfully!",
            project: savedProject
        });

    } catch (error) {
        res.status(400).json({
            message: "Error adding project",
            error: error.message
        });
    }
});

// POST - Save Contact Message
app.post("/api/contacts", async (req, res) => {
    try {
        const contact = new Contact(req.body);

        const savedContact = await contact.save();

        res.status(201).json({
            message: "Contact message saved successfully!",
            contact: savedContact
        });

    } catch (error) {
        res.status(400).json({
            message: "Error saving contact",
            error: error.message
        });
    }
});

// Start Server After MongoDB Connection
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {

        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log("Server running on port " + PORT);
        });

    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });
