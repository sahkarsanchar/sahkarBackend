import express from "express";
import { upload } from "../Config/multer.js";
import { uploadVideo, getAllVideos, deleteVideo } from "../Controller/videoController.js";

const videorouter = express.Router();

videorouter.post("/upload/video", upload.single("video"), uploadVideo);
videorouter.get("/upload/video", getAllVideos);
videorouter.delete("/upload/video/:id", deleteVideo);

export default videorouter;
