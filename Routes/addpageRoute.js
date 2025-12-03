import express from "express";
import { upload } from "../Config/multer.js";
import { addPage, showAllPages, updatePages, getPageByTitle, deletePageById } from "../Controller/addPageController.js";

const pageRouter = express.Router();

pageRouter.post("/addPages", upload.single("banner_image"), addPage);
pageRouter.get("/allPages", showAllPages);
pageRouter.get("/page/:title", getPageByTitle);
pageRouter.put("/updatePage/:id", upload.single("bannerimage"), updatePages);
pageRouter.delete("/page/:id", deletePageById);


export default pageRouter;