import mongoose from "mongoose";

const checkInSchema = new mongoose.Schema(
    {
        imageUrl: {
            type: String,
            required: true,
        },

        latitude: {
            type: Number,
            required: true,
        },

        longitude: {
            type: Number,
            required: true,
        },

        notes: {
            type: String,
            default: "",
        },

        checkedInAt: {
            type: Date,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model("CheckIn", checkInSchema);