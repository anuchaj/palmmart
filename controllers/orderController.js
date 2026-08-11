const Product = require("../models/Product");
const Order = require("../models/Order");

// Displays the order form with available products.
const getNewOrder = async (req, res) => {
    try {
        const products = await Product.find().sort({ name: 1 });
        res.render("orders/new-order", {
            title: "Place an Order",
            products
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to load order form.");
    }
};

// Creates an order and stores it in MongoDB Atlas.
const createOrder = async (req, res) => {
    try {
        const { customerName, email, phone, productId, quantity } = req.body;
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).send("Product not found.");
        }

        const orderQuantity = Number(quantity);

        if (!Number.isInteger(orderQuantity) || orderQuantity < 1) {
            return res.status(400).send("Invalid quantity.");
        }

        if (orderQuantity > product.quantity) {
            return res.status(400).send("Not enough product in stock.");
        }

        const total = product.price * orderQuantity;

        const order = await Order.create({
            customerName,
            email,
            phone,
            items: [{
                product: product._id,
                quantity: orderQuantity,
                price: product.price
            }],
            total
        });

        product.quantity -= orderQuantity;
        await product.save();

        res.render("orders/confirmation", {
            title: "Order Confirmation",
            order
        });
    } catch (error) {
        console.error(error);
        res.status(400).send("Unable to create order.");
    }
};

// Retrieves all orders and displays them in the admin area.
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("items.product")
            .sort({ createdAt: -1 });

        res.render("admin/orders", {
            title: "Manage Orders",
            orders
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Unable to load orders.");
    }
};

module.exports = {
    getNewOrder,
    createOrder,
    getOrders
};
