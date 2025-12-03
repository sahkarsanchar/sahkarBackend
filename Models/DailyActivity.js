import mongoose from "mongoose";

const DailyActivitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    date: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },
    video: {
      type: String,
      required: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("DailyActivity", DailyActivitySchema);
