
// =====================================
// BACKEND URL (RENDER)
// =====================================

const API_URL = "https://deepika-portfolio-backend-new.onrender.com"

// Example:
// const API_URL = "https://deepika-portfolio-backend.onrender.com";


// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

if (menuIcon && navLinks) {

    menuIcon.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
        });

    });
}


// =====================================
// 2. DISPLAY CURRENT YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =====================================
// 3. LOAD PROJECTS FROM MONGODB
// =====================================

async function loadProjects() {

    const projectContainer = document.getElementById("projectContainer");

    console.log("Loading projects...");

    if (!projectContainer) {
        console.error("Project container not found in HTML!");
        return;
    }

    try {

        const response = await fetch(API_URL + "/api/projects");

        console.log("API Response Status:", response.status);

        if (!response.ok) {
            throw new Error("Unable to fetch projects");
        }

        const projects = await response.json();

        console.log("Projects Received:", projects);

        projectContainer.innerHTML = "";

        if (projects.length === 0) {

            projectContainer.innerHTML =
                "<p>No projects available.</p>";

            return;
        }

        projects.forEach(function (project) {

            // Create project card
            const card = document.createElement("div");

            card.className = "card project-card";

            // Project title
            const title = document.createElement("h3");

            title.textContent = project.title;

            // Project description
            const description = document.createElement("p");

            description.textContent = project.description;

            // Project technologies
            const technologies = document.createElement("p");

            technologies.className = "technologies";

            technologies.textContent =
                "Technologies: " +
                (project.technologies || []).join(", ");

            // Add elements to card
            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(technologies);

            // GitHub link
            if (project.githubLink) {

                const github = document.createElement("a");

                github.textContent = "View on GitHub";

                github.href = project.githubLink;

                github.target = "_blank";

                github.rel = "noopener noreferrer";

                card.appendChild(github);
            }

            // Display card
            projectContainer.appendChild(card);

        });

        console.log("All projects displayed successfully!");

    } catch (error) {

        console.error("Project Loading Error:", error);

        projectContainer.innerHTML =
            "<p>Unable to load projects. Please try again later.</p>";

    }
}


// =====================================
// 4. CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {

            formMessage.textContent = "Please fill in all fields.";

            formMessage.style.color = "red";

            return;
        }

        try {

            const response = await fetch(
                API_URL + "/api/contacts",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        name: name,

                        email: email,

                        message: message

                    })
                }
            );

            if (!response.ok) {

                throw new Error("Message could not be sent");

            }

            formMessage.textContent =
                "Message sent successfully!";

            formMessage.style.color = "green";

            contactForm.reset();

        } catch (error) {

            console.error("Contact Form Error:", error);

            formMessage.textContent =
                "Unable to send message. Please try again.";

            formMessage.style.color = "red";

        }

    });

}


// =====================================
// 5. LOAD PROJECTS WHEN PAGE OPENS
// =====================================

loadProjects();
