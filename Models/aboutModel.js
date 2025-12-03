import mongoose from "mongoose";

const aboutSchema = new mongoose.Schema({
  hero: {
    title: { type: String, required: true },
    subtitle: { type: String },
  },
  introduction: {
    title: { type: String },
    paragraphs: [{ type: String }],
  },
  mission: {
    title: { type: String },
    content: { type: String },
  },
  vision: {
    title: { type: String },
    content: { type: String },
  },
  coreValues: [
    {
      icon: { type: String },
      title: { type: String },
      text: { type: String },
    },
  ],
  whatWeOffer: [
    {
      title: { type: String },
      text: { type: String },
    },
  ],
  impact: [
    {
      number: { type: String },
      label: { type: String },
      description: { type: String },
    },
  ],
  whyChooseUs: [
    {
      emoji: { type: String },
      title: { type: String },
      text: { type: String },
    },
  ],
  callToAction: {
    title: { type: String },
    subtitle: { type: String },
    buttons: [
      {
        label: { type: String },
        link: { type: String },
      },
    ],
  },
}, { timestamps: true });

export default mongoose.model("AboutPage", aboutSchema);
