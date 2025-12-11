import mongoose from "mongoose";

const placeSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        description: { type: String, required: true },
        region: { type: String, required: false },
        category: { type: String, required: false },
        image: { type: String, required: false, default: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400" }
    },
    {
        versionKey: false,
        timestamps: true
    }
)

const placeModel = new mongoose.model("discover-oman-places", placeSchema)

export default placeModel

