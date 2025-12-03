import ImageUpload from "../Models/ImageUpload.js";
import fs from "fs";
import path from "path";

export const uploadImage = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ success: false, message: "No image uploaded" });

        const filePath = `${process.env.IMAGEURI}/${req.file.path.replace(/\\/g, "/")}`;

        const newImage = new ImageUpload({
            title: req.body.title,
            description: req.body.description,
            url: filePath,
        });

        await newImage.save();
        res.status(201).json({ success: true, message: "Image uploaded successfully", data: newImage });
    } catch (error) {
        console.error("Image Upload Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const getAllImages = async (req, res) => {
    try {
        const images = await ImageUpload.find().sort({ createdAt: -1 });

        res.status(200).json({ success: true, count: images.length, data: images, });
    } catch (error) {
        console.error("❌ Get Images Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch images",
            error: error.message,
        });
    }
};

export const deleteImage = async (req, res) => {
    try {
        const { id } = req.params;

        const image = await ImageUpload.findById(id);
        if (!image) {
            return res.status(404).json({ success: false, message: "Image not found" });
        }
        const filePath = path.resolve(`./uploads/${path.basename(image.url)}`);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
        await ImageUpload.findByIdAndDelete(id);

        res.json({ success: true, message: "🗑️ Image deleted successfully" });
    } catch (error) {
        console.error("❌ Error deleting image:", error);
        res.status(500).json({
            success: false,
            message: "Server error while deleting image",
            error: error.message,
        });
    }
};