const Product = require("../models/Product");

// Displays the home page with featured products from the database.
const getHome = async (req, res) => {
    const featuredProducts = await Product.find({ featured: true }).limit(3);

    res.render("index", {
        title: "Home",
        featuredProducts
    });
};

// Displays the About Us page.
const getAbout = (req, res) => {
    res.render("about", {
        title: "About Us"
    });
};

// Displays the Contact page.
const getContact = (req, res) => {
    res.render("contact", {
        title: "Contact"
    });
};

module.exports = {
    getHome,
    getAbout,
    getContact
};
