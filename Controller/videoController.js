import VideoUpload from "../Models/VideoUpload.js";
import fs from "fs";
import path from "path";

// Upload Video
export const uploadVideo = async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ success: false, message: "No video uploaded" });

    const filePath = `${process.env.IMAGEURI}/${req.file.path.replace(/\\/g, "/")}`;

    const newVideo = new VideoUpload({
      title: req.body.title,
      description: req.body.description,
      url: filePath,
    });

    await newVideo.save();
    res.status(201).json({ success: true, message: "Video uploaded successfully", data: newVideo });
  } catch (error) {
    console.error("Video Upload Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// Get All Videos
export const getAllVideos = async (req, res) => {
  try {
    const videos = await VideoUpload.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: videos.length, data: videos });
  } catch (error) {
    console.error("Get Videos Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch videos" });
  }
};

// Delete Video
export const deleteVideo = async (req, res) => {
  try {
    const { id } = req.params;
    const video = await VideoUpload.findById(id);
    if (!video)
      return res.status(404).json({ success: false, message: "Video not found" });

    const filePath = path.resolve(`./uploads/${path.basename(video.url)}`);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await VideoUpload.findByIdAndDelete(id);
    res.json({ success: true, message: "Video deleted successfully" });
  } catch (error) {
    console.error("Error deleting video:", error);
    res.status(500).json({ success: false, message: "Server error while deleting video" });
  }
};

