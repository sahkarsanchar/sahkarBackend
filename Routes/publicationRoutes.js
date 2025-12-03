// routes/publicationRoutes.js
import express from "express";
import { upload } from "../Config/multer.js";
import { savePublication, getPublication, updatePublication } from "../Controller/publicationController.js";

const publicaionrouter = express.Router();

publicaionrouter.post("/publication/save", upload.any(), savePublication);
publicaionrouter.get("/publication/get", getPublication);
publicaionrouter.put("/publication/update/:id", upload.any(), updatePublication);

export default publicaionrouter;