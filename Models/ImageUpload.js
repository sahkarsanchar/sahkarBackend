import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    title: { type: String },
    description: { type: String },
    url: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("ImageUpload", imageSchema);
