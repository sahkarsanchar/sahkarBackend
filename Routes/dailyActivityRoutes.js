import express from "express";
import {
    addDailyActivity,
    getDailyActivities,
    deleteDailyActivity,
} from "../Controller/dailyActivityController.js";
import { upload } from "../Config/multer.js";

const daillyactivityrouter = express.Router();

daillyactivityrouter.post(
    "/dallyactivity/add",
    upload.fields([
        { name: "image", maxCount: 1 },
        { name: "video", maxCount: 1 },
    ]),
    addDailyActivity
);

daillyactivityrouter.get("/dallyactivity/all", getDailyActivities);
daillyactivityrouter.delete("/dallyactivity/delete/:id", deleteDailyActivity);

export default daillyactivityrouter;