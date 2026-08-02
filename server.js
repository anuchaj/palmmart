const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Home Route
app.get("/", (req, res) => {
    res.send("<h1>Welcome to PalmMart</h1><p>The server is running successfully!</p>");
});

// Start Server
app.listen(PORT, () => {
    console.log(`PalmMart server running on http://localhost:${PORT}`);
});
