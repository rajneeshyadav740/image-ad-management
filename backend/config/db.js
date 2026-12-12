console.log("MongoDB URI loaded:", Boolean(process.env.MONGODB_URI));
console.log("MongoDB URI starts correctly:",
    process.env.MONGODB_URI?.startsWith("mongodb"));
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

export default connectDB;
