import mongoose from "mongoose";
import { type } from "os";

const magazineSchema = new mongoose.Schema({
  title: String,
  description: String,
  file: String,
  date: String,
  pages: String,
  downloads: String,
  topics: [{  
    type: String
  }],
  rating: String,
  featured: Boolean,
  highlights: [String],
  coverColor: String
});

const statSchema = new mongoose.Schema({
  icon: String,
  value: String,
  label: String,
  color: String,
  bgColor: String,
  iconColor: String,
  borderColor: String
});

const publicationSchema = new mongoose.Schema({
  hero: {
    heading: String,
    subheading: String,
    description: String,
  },
  stats: [statSchema],
  magazines: [magazineSchema],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Publication", publicationSchema);
