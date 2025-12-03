import express from "express";
import { addHumareKaam, deleteHumarekaamById, getHumareKaamByPageId, updateHumareKaamById } from "../Controller/humareKaamController.js";
import { upload } from "../config/multer.js";

const routerKaam = express.Router();

routerKaam.post("/hamarkaam", upload.any(), addHumareKaam);
routerKaam.get("/hamarkaam/:pageId", getHumareKaamByPageId);
routerKaam.put("/update/:pageId", upload.array("images"), updateHumareKaamById);
routerKaam.delete("/hamarkaamdelete/:pageId/:sectionId", deleteHumarekaamById);

export default routerKaam;
