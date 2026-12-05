
console.log("DEEpIKA PORTFOLIO SERVER STARTING...");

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

// =====================================
// 1. HOME ROUTE
// =====================================

app.get("/", (req, res) => {
    res.send("Deepika Portfolio Backend is Running!");
});

// =====================================
// 2. CHECK ROUTE
// =====================================

app.get("/check", (req, res) => {
    res.send("Correct Deepika Portfolio Server!");
});

// =====================================
// 3. GET ALL PROJECTS
// =====================================

app.get("/api/projects", async (req, res) => {
    try {
        const projects = await Project.find();

        res.status(200).json(projects);

    } catch (error) {
        console.error("Project Fetch Error:", error.message);

        res.status(500).json({
            message: "Error fetching projects",
            error: error.message
        });
    }
});

// =====================================
// 4. ADD NEW PROJECT
// =====================================

app.post("/api/projects", async (req, res) => {
    try {
        const project = new Project(req.body);

        const savedProject = await project.save();

        res.status(201).json({
            message: "Project added successfully!",
            project: savedProject
        });

    } catch (error) {
        console.error("Project Save Error:", error.message);

        res.status(400).json({
            message: "Error adding project",
            error: error.message
        });
    }
});

// =====================================
// 5. SAVE CONTACT MESSAGE
// =====================================

app.post("/api/contacts", async (req, res) => {
    try {
        const contact = new Contact(req.body);

        const savedContact = await contact.save();

        res.status(201).json({
            message: "Contact message saved successfully!",
            contact: savedContact
        });

    } catch (error) {
        console.error("Contact Save Error:", error.message);

        res.status(400).json({
            message: "Error saving contact",
            error: error.message
        });
    }
});

// =====================================
// 6. CONNECT MONGODB AND START SERVER
// =====================================

const PORT = process.env.PORT || 5000;

if (!process.env.MONGO_URI) {
    console.error("ERROR: MONGO_URI is missing in environment variables.");
    process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
    .then(() => {

        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log("Server running on port " + PORT);
        });

    })
    .catch((error) => {
        console.error("MongoDB Connection Error:", error.message);
        process.exit(1);
    });
