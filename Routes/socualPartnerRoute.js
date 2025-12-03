import express from "express";
import {
    getAllSocialPartnerPages,
    getSocialPartnerPageById,
    createSocialPartnerPage,
} from "../Controller/socialPartnerController.js";

const socialrouter = express.Router();

socialrouter.get("/supprtpartner", getAllSocialPartnerPages);
socialrouter.get("/supprtpartner/:id", getSocialPartnerPageById);
socialrouter.post("/supprtpartner", createSocialPartnerPage);

export default socialrouter;
