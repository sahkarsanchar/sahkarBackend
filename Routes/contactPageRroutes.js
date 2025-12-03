import express from "express";
import { createContact, getContactPage } from "../Controller/contactController.js";

const contactrouter = express.Router();

contactrouter.post("/contact-page", createContact);
contactrouter.get("/contact-page", getContactPage);

export default contactrouter;
