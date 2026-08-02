const Product = require("../models/Product");

const getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({
            createdAt: -1
        });

        console.log(products);

        res.render("products", {
            title: "Products",
            products
        });
    } catch (error) {
        console.error(error);

        res.status(500).send(error.message);
    }
};

module.exports = {
    getProducts
};