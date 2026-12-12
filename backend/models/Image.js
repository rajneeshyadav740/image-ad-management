
import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
    {
        imageUrl: {
            type: String,
            required: true
        },
        cloudinaryPublicId: {
            type: String,
            required: true
        }
    },
    {
        timestamps: { createdAt: true, updatedAt: false }
    }
);

const Image = mongoose.model("Image", imageSchema);

export default Image;
