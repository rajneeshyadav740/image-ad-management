
import "dotenv/config";
import express from "express";
import cors from "cors";
import multer from "multer";
import connectDB from "./config/db.js";
import imageRoutes from "./routes/imageRoutes.js";
import adRoutes from "./routes/adRoutes.js";

const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));
app.use(express.json());

// API Routes
app.use("/api/images", imageRoutes);
app.use("/api/ads", adRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Image Management API is running");
});
 // Handle upload errors
app.use((err, req, res, next) => {
    console.error("Server error:", err.message);

    if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({
                success: false,
                message: "Image size must be 5 MB or less"
            });
        }
    }

    if (err.message === "Only JPG, PNG and WEBP images are allowed") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    return res.status(500).json({
        success: false,
        message: "Something went wrong"
    });
});


// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
 