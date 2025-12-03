import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    title: { type: String },
    description: { type: String },
    url: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("VideoUpload", videoSchema);
