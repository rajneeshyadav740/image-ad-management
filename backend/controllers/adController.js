
import Advertisement from "../models/Advertisement.js";
import cloudinary from "../config/cloudinary.js";

// Upload advertisement
export const uploadAd = async (req, res) => {
    let uploadedPublicId = null;

    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select an advertisement image"
            });
        }

        // Upload to Cloudinary
        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: "image-management/advertisements",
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

        // Save in MongoDB
        const advertisement = await Advertisement.create({
            imageUrl: result.secure_url,
            cloudinaryPublicId: result.public_id
        });

        return res.status(201).json({
            success: true,
            message: "Advertisement uploaded successfully",
            advertisement
        });

    } catch (error) {
        if (uploadedPublicId) {
            try {
                await cloudinary.uploader.destroy(uploadedPublicId);
            } catch (cleanupError) {
                console.error("Cloudinary cleanup failed:", cleanupError.message);
            }
        }

        console.error("Advertisement upload error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Advertisement upload failed"
        });
    }
};

// Get all advertisements
export const getAds = async (req, res) => {
    try {
        const advertisements = await Advertisement.find().sort({
            createdAt: -1
        });

        return res.status(200).json({
            success: true,
            advertisements
        });

    } catch (error) {
        console.error("Fetch advertisements error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch advertisements"
        });
    }
};

// Delete advertisement
export const deleteAd = async (req, res) => {
    try {
        const advertisement = await Advertisement.findById(req.params.id);

        if (!advertisement) {
            return res.status(404).json({
                success: false,
                message: "Advertisement not found"
            });
        }

        await cloudinary.uploader.destroy(
            advertisement.cloudinaryPublicId
        );

        await advertisement.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Advertisement deleted successfully"
        });

    } catch (error) {
        console.error("Delete advertisement error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete advertisement"
        });
    }
};
 