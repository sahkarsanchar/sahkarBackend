import express from "express";
import { createGrantPage, getAllGrantPages, getGrantPageById, updateGrantPage, deleteGrantPage } from "../Controller/grantPage.js";

const anudanrouter = express.Router();

anudanrouter.post("/createanu", createGrantPage);
anudanrouter.get("/getanu", getAllGrantPages);
anudanrouter.get("/getanuby/:id", getGrantPageById);
anudanrouter.put("/updateanu/:id", updateGrantPage);
anudanrouter.delete("/delete/:id", deleteGrantPage);

export default anudanrouter;
