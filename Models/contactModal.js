import mongoose from "mongoose";

const contactInfoSchema = new mongoose.Schema({
  icon: { type: String },
  title: { type: String },
  detail: { type: String },
  subdetail: { type: String },
});

const departmentSchema = new mongoose.Schema({
  name: { type: String },
  contact: { type: String },
  phone: { type: String },
});

const socialLinkSchema = new mongoose.Schema({
  name: { type: String },
  icon: { type: String },
  link: { type: String },
});

const faqSchema = new mongoose.Schema({
  question: { type: String },
  answer: { type: String },
});

const contactPageSchema = new mongoose.Schema(
  {
    hero: {
      title: { type: String },
      subtitle: { type: String },
      tagline: { type: String },
    },
    contactInfo: [contactInfoSchema],
    departments: [departmentSchema],
    socialLinks: [socialLinkSchema],
    faqs: [faqSchema],
  },
  { timestamps: true }
);

export const ContactPage = mongoose.model("ContactPage", contactPageSchema);
