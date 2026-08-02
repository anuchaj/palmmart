const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

// EJS Configuration
app.set("view engine", "ejs");

// Routes

app.get("/", (req, res) => {
    res.render("index", {
        title: "Home"
    });
});

app.get("/products", (req, res) => {
    res.render("products", {
        title: "Products"
    });
});

app.get("/about", (req, res) => {
    res.render("about", {
        title: "About Us"
    });
});

app.get("/contact", (req, res) => {
    res.render("contact", {
        title: "Contact"
    });
});


// Start Server
app.listen(PORT, () => {
    console.log(`PalmMart running at http://localhost:${PORT}`);
});
