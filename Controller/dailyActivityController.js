import DailyActivity from "../Models/DailyActivity.js";
import fs from "fs";
import path from "path";

export const addDailyActivity = async (req, res) => {
    try {
        const { title, description, date } = req.body;

        const imageFile = req.files?.image?.[0];
        const videoFile = req.files?.video?.[0];

        if (!imageFile && !videoFile) {
            return res.status(400).json({
                success: false,
                message: "At least one file (image or video) is required",
            });
        }

        const imageUrl = imageFile
            ? `${process.env.IMAGEURI}/uploads/${imageFile.filename}`
            : null;

        const videoUrl = videoFile
            ? `${process.env.IMAGEURI}/uploads/${videoFile.filename}`
            : null;

        const newActivity = new DailyActivity({
            title,
            description,
            date,
            image: imageUrl,
            video: videoUrl,
        });

        await newActivity.save();

        res.status(201).json({
            success: true,
            message: "Daily Activity Added Successfully",
            data: newActivity,
        });
    } catch (error) {
        console.log("Add Daily Activity Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
export const getDailyActivities = async (req, res) => {
    try {
        const activities = await DailyActivity.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: activities,
        });
    } catch (error) {
        console.log("Fetch Daily Activities Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const deleteDailyActivity = async (req, res) => {
    try {
        const activity = await DailyActivity.findById(req.params.id);

        if (!activity) {
            return res.status(404).json({
                success: false,
                message: "Activity not found",
            });
        }

        if (activity.image) {
            const imgName = path.basename(activity.image);
            const imgPath = path.join("uploads", imgName);

            fs.unlink(imgPath, (err) => {
                if (err) console.log("Failed to delete image:", err);
            });
        }

        if (activity.video) {
            const vidName = path.basename(activity.video);
            const vidPath = path.join("uploads", vidName);

            fs.unlink(vidPath, (err) => {
                if (err) console.log("Failed to delete video:", err);
            });
        }

        await DailyActivity.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Daily Activity deleted successfully",
        });
    } catch (error) {
        console.log("Delete Daily Activity Error:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};