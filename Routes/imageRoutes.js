import express from "express";
import { upload } from "../Config/multer.js";
import { uploadImage, getAllImages, deleteImage } from "../Controller/imageController.js";

const imagerouter = express.Router();

imagerouter.post("/upload/image", upload.single("image"), uploadImage);
imagerouter.get("/upload/image", getAllImages);
imagerouter.delete("/image/:id", deleteImage);

export default imagerouter;
