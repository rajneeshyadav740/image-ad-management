
import Image from "../models/Image.js";
import cloudinary from "../config/cloudinary.js";

// Upload normal image
export const uploadImage = async (req, res) => {
    let uploadedPublicId = null;

    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select an image"
            });
        }

        // Upload image to Cloudinary
        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: "image-management/gallery",
                    resource_type: "image"
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            );

            stream.end(req.file.buffer);
        });

        uploadedPublicId = result.public_id;

        // Save image details in MongoDB
        const image = await Image.create({
            imageUrl: result.secure_url,
            cloudinaryPublicId: result.public_id
        });

        return res.status(201).json({
            success: true,
            message: "Image uploaded successfully",
            image
        });

    } catch (error) {
        // Cleanup Cloudinary image if database save fails
        if (uploadedPublicId) {
            try {
                await cloudinary.uploader.destroy(uploadedPublicId);
            } catch (cleanupError) {
                console.error("Cloudinary cleanup failed:", cleanupError.message);
            }
        }

        console.error("Image upload error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Image upload failed"
        });
    }
};

// Get all gallery images
export const getImages = async (req, res) => {
    try {
        const images = await Image.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            images
        });

    } catch (error) {
        console.error("Fetch images error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch images"
        });
    }
};

// Delete gallery image
export const deleteImage = async (req, res) => {
    try {
        const image = await Image.findById(req.params.id);

        if (!image) {
            return res.status(404).json({
                success: false,
                message: "Image not found"
            });
        }

        await cloudinary.uploader.destroy(image.cloudinaryPublicId);

        await image.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Image deleted successfully"
        });

    } catch (error) {
        console.error("Delete image error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete image"
        });
    }
};
