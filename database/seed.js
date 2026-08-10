require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("../models/Product");

const products = [
    {
        name: "Premium Red Palm Oil (1L)",
        description: "Freshly processed premium red palm oil.",
        category: "Palm Oil",
        price: 2500,
        quantity: 30,
        featured: true
    },
    {
        name: "Premium Red Palm Oil (5L)",
        description: "Five litre container of premium palm oil.",
        category: "Palm Oil",
        price: 11500,
        quantity: 20,
        featured: true
    },
    {
        name: "Palm Kernel Oil",
        description: "Natural palm kernel oil.",
        category: "Palm Kernel Oil",
        price: 3000,
        quantity: 15
    },
    {
        name: "Garri (5kg)",
        description: "Fresh white garri.",
        category: "Garri",
        price: 6000,
        quantity: 25
    },
    {
        name: "Beans (5kg)",
        description: "Quality brown beans.",
        category: "Beans",
        price: 9500,
        quantity: 18
    },
    {
        name: "Local Rice (10kg)",
        description: "Stone-free local rice.",
        category: "Rice",
        price: 18000,
        quantity: 12
    }
];

// Clears the products collection and inserts the sample PalmMart products.
const seedDatabase = async () => {
    try {

        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME
        });

        await Product.deleteMany();

        await Product.insertMany(products);

        console.log("Database seeded successfully.");

        process.exit();
    } catch (error) {
        console.error(error);

        process.exit(1);
    }
};

seedDatabase();
