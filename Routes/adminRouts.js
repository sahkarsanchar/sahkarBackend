import express from "express";
import { adminRegister, loginAdmin } from "../Controller/adminController.js";

const adminRouter = express.Router();

adminRouter.post("/admin", adminRegister);
adminRouter.post("/login", loginAdmin);

export default adminRouter;