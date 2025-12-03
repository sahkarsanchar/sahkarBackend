import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./Config/db.js";
import adminRouter from "./Routes/adminRouts.js";
import pageRouter from "./Routes/addpageRoute.js";
import cors from "cors";
import routerKaam from "./Routes/HamareKaamRoutes.js";
import aboutrouter from "./Routes/aboutRoutes.js";
import pressrouter from "./Routes/pressStatementRoutes.js";
import imagerouter from "./Routes/imageRoutes.js";
import videorouter from "./Routes/videoRoutes.js";
import publicaionrouter from "./Routes/publicationRoutes.js";
import userrouter from "./Routes/userRoutes.js";
import donationrouter from "./Routes/donationRoutes.js";
import anudanrouter from "./Routes/projectAnudanRoute.js";
import socialrouter from "./Routes/socualPartnerRoute.js";
import contactrouter from "./Routes/contactPageRroutes.js";
import daillyactivityrouter from "./Routes/dailyActivityRoutes.js";

dotenv.config();
const PORT = process.env.PORT || 5000;
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", adminRouter);
app.use("/api", pageRouter);
app.use("/api", routerKaam);
app.use("/api", aboutrouter);
app.use("/api", pressrouter);
app.use("/api", imagerouter);
app.use("/api", videorouter);
app.use("/api", publicaionrouter);
app.use("/api", userrouter);
app.use("/api", donationrouter);
app.use("/api", anudanrouter);
app.use("/api", socialrouter);
app.use("/api", contactrouter);
app.use("/api", daillyactivityrouter);
app.use("/uploads", express.static("uploads"));

connectDb()
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.error("❌ DB connection failed:", err.message));