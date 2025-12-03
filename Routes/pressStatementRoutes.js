import express from "express";
import { addOrUpdatePressStatement, getPressStatement, } from "../Controller/pressStatementController.js";
import { upload } from "../Config/multer.js"
const pressrouter = express.Router();

pressrouter.post("/press-statement", upload.any(), addOrUpdatePressStatement);
pressrouter.get("/press-statement/:pageId", getPressStatement);

export default pressrouter;
