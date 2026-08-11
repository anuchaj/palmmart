const express = require("express");
require("dotenv").config();

const connectDB = require("./config/database");

const indexRoutes = require("./routes/indexRoutes");
const productRoutes = require("./routes/productRoutes");
const adminRoutes = require("./routes/adminRoutes");
const orderRoutes = require("./routes/orderRoutes");
const cookieParser = require("cookie-parser");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static("public"));

// EJS Configuration
app.set("view engine", "ejs");

// Routes
app.use("/", indexRoutes);
app.use("/products", productRoutes);
app.use("/admin", adminRoutes);
app.use("/orders", orderRoutes);


// Connects to MongoDB before starting the PalmMart web server.
const startServer = async () => {

    // Connect to MongoDB
    await connectDB();

    app.listen(PORT, () => {
        console.log(`PalmMart running at http://localhost:${PORT}`);
    });
};

startServer();
