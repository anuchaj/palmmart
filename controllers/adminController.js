const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Product = require("../models/Product");
const User = require("../models/User");

// Displays the administrator login page.
const getLogin = (req, res) => {
    res.render("admin/login", {
        title: "Admin Login",
        error: null
    });
};

// Authenticates an administrator and creates a JWT.
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.render("admin/login", {
                title: "Admin Login",
                error: "Invalid email or password."
            });
        }

        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.render("admin/login", {
                title: "Admin Login",
                error: "Invalid email or password."
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "2h"
            }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 2 * 60 * 60 * 1000
        });

        res.redirect("/admin/products");
    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to log in.");
    }
};

// Logs the administrator out by removing the authentication cookie.
const logout = (req, res) => {
    res.clearCookie("token");
    res.redirect("/admin/login");
};

// Displays the administrator product management page.
const getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.render("admin/products", {
            title: "Manage Products",
            products
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to load products.");
    }
};

// Displays the form for creating a new product.
const getAddProduct = (req, res) => {
    res.render("admin/product-form", {
        title: "Add Product",
        product: null,
        formAction: "/admin/products"
    });
};

// Creates a new product in MongoDB Atlas.
const createProduct = async (req, res) => {
    try {
        const { name, description, category, price, quantity, image, featured } = req.body;

        await Product.create({
            name,
            description,
            category,
            price,
            quantity,
            image,
            featured: featured === "on"
        });

        res.redirect("/admin/products");
    } catch (error) {
        console.error(error);
        res.status(400).send("Unable to create product.");
    }
};

// Displays the form for editing an existing product.
const getEditProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).send("Product not found.");
        }

        res.render("admin/product-form", {
            title: "Edit Product",
            product,
            formAction: `/admin/products/${product._id}/edit`
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to load product.");
    }
};

// Updates an existing product in MongoDB Atlas.
const updateProduct = async (req, res) => {
    try {
        const { name, description, category, price, quantity, image, featured } = req.body;

        await Product.findByIdAndUpdate(
            req.params.id,
            {
                name,
                description,
                category,
                price,
                quantity,
                image,
                featured: featured === "on"
            },
            { runValidators: true }
        );

        res.redirect("/admin/products");
    } catch (error) {
        console.error(error);
        res.status(400).send("Unable to update product.");
    }
};

// Deletes a product from MongoDB Atlas.
const deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.redirect("/admin/products");
    } catch (error) {
        console.error(error);
        res.status(400).send("Unable to delete product.");
    }
};


module.exports = {
    getLogin,
    login,
    logout,
    getProducts,
    getAddProduct,
    createProduct,
    getEditProduct,
    updateProduct,
    deleteProduct
};

