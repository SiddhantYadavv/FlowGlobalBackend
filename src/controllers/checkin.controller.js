import fs from "fs/promises";
import cloudinary from "../config/cloudinary.js";
import CheckIn from "../models/CheckIn.js";

export async function createCheckIn(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Image is required",
            });
        }

        const uploadResult = await cloudinary.uploader.upload(
            req.file.path,
            {
                folder: "offline-checkins",
            }
        );

        await fs.unlink(req.file.path);

        const checkIn = await CheckIn.create({
            imageUrl: uploadResult.secure_url,

            latitude: Number(req.body.latitude),

            longitude: Number(req.body.longitude),

            notes: req.body.notes,

            checkedInAt: req.body.checkedInAt,
        });

        return res.status(201).json({
            success: true,
            data: checkIn,
        });
    } catch (error) {
        console.log(error);

        if (req.file) {
            try {
                await fs.unlink(req.file.path);
            } catch { }
        }

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}