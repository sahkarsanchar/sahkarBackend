// models/Donation.js
import mongoose from "mongoose";

const DonationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Donor name is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    lowercase: true,
  },
  phone: {
    type: String,
  },
  amount: {
    type: Number,
    required: [true, "Donation amount is required"],
  },
  paymentMethod: {
    type: String,
    enum: ["UPI", "Credit Card", "Debit Card", "Net Banking"],
    required: [true, "Payment method is required"],
  },
  proofType: {
    type: String,
    enum: ["transaction", "screenshot"],
    required: true,
  },
  transactionNumber: {
    type: String,
    default: null,
  },
  screenshot: {
    type: String,
    default: null,
  },
  status: {
    type: String,
    enum: ["pending", "verified", "failed"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Donation", DonationSchema);
