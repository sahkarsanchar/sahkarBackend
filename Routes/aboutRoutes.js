import express from "express";
import { getAboutPage, saveAboutPage, updateAboutPage } from "../Controller/aboutController.js";

const aboutrouter = express.Router();

aboutrouter.get("/about", getAboutPage);
aboutrouter.post("/about", saveAboutPage);
aboutrouter.put("/about/:id", updateAboutPage);


export default aboutrouter;
