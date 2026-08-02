const Product = require("../models/Product");

const getHome = async (req, res) => {
    const featuredProducts = await Product.find({ featured: true }).limit(3);

    res.render("index", {
        title: "Home",
        featuredProducts
    });
};

const getAbout = (req, res) => {
    res.render("about", {
        title: "About Us"
    });
};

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
