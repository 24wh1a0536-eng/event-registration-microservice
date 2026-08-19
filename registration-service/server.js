const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

// GET home page
app.get("/", (req, res) => {
    res.send("Registration Microservice is running!");
});

// POST registration
app.post("/register", (req, res) => {

    const { name, email, phone, event } = req.body;

    if (!name || !email || !phone || !event) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    console.log("New Registration");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Event:", event);

    res.json({
        message: "Registration successful!",
        user: {
            name,
            email,
            phone,
            event
        }
    });
});

app.listen(PORT, () => {
    console.log(`Registration Service running on http://localhost:${PORT}`);
});