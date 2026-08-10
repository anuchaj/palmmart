const mongoose = require("mongoose");

// Connects PalmMart to the MongoDB Atlas database.
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME
        });

        console.log(`MongoDB connected to ${process.env.DB_NAME}.`);
    } catch (error) {
        console.error("Database connection failed.");
        console.error(error.message);

        process.exit(1);
    }
};

module.exports = connectDB;
