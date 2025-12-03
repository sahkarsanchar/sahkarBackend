import mongoose from "mongoose";

const addPageSchema = new mongoose.Schema({
    pagetitle: { type: String, required: true },
    pageheading: { type: String, required: true },
    bannerimage: { type: String, required: true },
    headertextcolor: { type: String, required: true },
    content: { type: String, required: true }
}, { timestamps: true })

export const Addpage = mongoose.model("Addpage", addPageSchema);