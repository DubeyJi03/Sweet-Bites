const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;

        if (!mongoUri) {
            throw new Error(
                "Missing MongoDB connection string. Set MONGO_URI or MONGODB_URI."
            );
        }

        const options = {
            serverSelectionTimeoutMS: 10000,
            socketTimeoutMS: 45000,
            family: 4,
        };

        console.log("Attempting to connect to MongoDB...");

        await mongoose.connect(mongoUri, options);

        console.log("MongoDB connected successfully");
        console.log(`Database: ${mongoose.connection.name}`);
    } catch (err) {
        console.error("MongoDB connection failed");
        console.error("Error name:", err.name);
        console.error("Error message:", err.message);

        if (err.message.includes("ENOTFOUND") || err.message.includes("queryTxt")) {
            console.error("\nDNS resolution error detected.");
            console.error("Possible solutions:");
            console.error("1. Check your internet connection");
            console.error("2. Verify MONGO_URI or MONGODB_URI is correct");
            console.error("3. Check if your IP is whitelisted in MongoDB Atlas Network Access");
            console.error("4. Try using a standard mongodb:// connection string instead of mongodb+srv://");
            console.error("5. Check firewall or antivirus settings that might block DNS queries");
        } else if (err.message.toLowerCase().includes("authentication")) {
            console.error("\nAuthentication error detected.");
            console.error("Check your MongoDB username and password in the connection string");
        }

        console.error("\nFull error details:", err);
        process.exit(1);
    }
};

module.exports = connectDB;
