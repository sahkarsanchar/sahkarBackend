import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema({
  id: Number,
  pageId: String,
  title: String,
  subtitle: String,
  content: String,
  image: { type: String, default: "" },
  titleColor: String,
  subtitleColor: String,
  descriptionColor: String,
  sectionBg: String,
  descriptionBg: String,
});

const cmsPageSchema = new mongoose.Schema({
  pageId: String,
  sections: [sectionSchema],
});

const HumareKaam = mongoose.model("HumareKaam", cmsPageSchema);
export default HumareKaam;
