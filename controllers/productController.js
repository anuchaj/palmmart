const Product = require("../models/Product");

// Retrieves all products from MongoDB and displays the products page.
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

// Retrieves one product by ID and displays its details page.
const getProductDetails = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).send("Product not found.");
        }

        res.render("product-details", {
            title: product.name,
            product
        });
    } catch (error) {
        console.error(error);
        res.status(500).send(error.message);
    }
};

module.exports = {
    getProducts,
    getProductDetails
};
