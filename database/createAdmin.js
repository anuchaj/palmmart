require("dotenv").config();
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const User = require("../models/User");

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME
        });

        const password = "PalmMartAdmin123!";
        const hashedPassword = await bcrypt.hash(password, 12);

        const existingUser = await User.findOne({
            email: "admin@palmmart.com"
        });

        if (existingUser) {
            console.log("Admin user already exists.");
            process.exit(0);
        }

        await User.create({
            name: "PalmMart Administrator",
            email: "admin@palmmart.com",
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin user created successfully.");
        console.log("Email: admin@palmmart.com");
        console.log("Password: PalmMartAdmin123!");

        process.exit(0);
    } catch (error) {
        console.error("Unable to create admin user.");
        console.error(error);
        process.exit(1);
    }
};

createAdmin();
