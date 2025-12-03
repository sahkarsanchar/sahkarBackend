import express from "express";
import {
  createDonation,
  getAllDonations,
  getDonationById,
  deleteDonation,
  updateDonationStatus,
} from "../Controller/donationController.js";
import { upload } from "../Config/multer.js";
import { getDonationPage, saveDonationPage } from "../Controller/donationPageController.js";

const donationrouter = express.Router();

donationrouter.post("/makedonate", upload.single("screenshot"), createDonation);
donationrouter.get("/getalldonate", getAllDonations);
donationrouter.get("/getdonate/:id", getDonationById);
donationrouter.delete("/deletedonate/:id", deleteDonation);
donationrouter.patch("/donation/:id/status", updateDonationStatus);
donationrouter.post("/donation/page", saveDonationPage);
donationrouter.get("/donation/page", getDonationPage);


export default donationrouter;
