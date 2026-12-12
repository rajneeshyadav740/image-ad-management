
import mongoose from "mongoose";

const advertisementSchema = new mongoose.Schema(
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

const Advertisement = mongoose.model(
    "Advertisement",
    advertisementSchema
);

export default Advertisement;
