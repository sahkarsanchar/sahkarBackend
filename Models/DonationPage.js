import mongoose from "mongoose";

const ImpactSchema = new mongoose.Schema({
  icon: String, // store icon name e.g. "Heart"
  amount: String,
  impact: String,
  bgColor: String,
  iconColor: String,
  borderColor: String,
});

const CauseSchema = new mongoose.Schema({
  title: String,
  description: String,
  raised: String,
  goal: String,
  percentage: Number,
  gradient: String,
  supporters: Number,
});

const TrustSchema = new mongoose.Schema({
  icon: String,
  title: String,
  text: String,
  bg: String,
});

const BankDetailsSchema = new mongoose.Schema({
  accountName: String,
  accountNumber: String,
  ifsc: String,
  bank: String,
  branch: String,
  upiId: String,
});

const DonationPageSchema = new mongoose.Schema(
  {
    heroTitle: { type: String, default: "डोनेशन / दान" },
    heroSubtitle: {
      type: String,
      default:
        "आपका छोटा सा योगदान किसी के जीवन में बड़ा बदलाव ला सकता है। सहकार संचार के माध्यम से ग्रामीण विकास, शिक्षा, स्वास्थ्य और महिला सशक्तिकरण में अपना योगदान दें। हर दान 100% पारदर्शिता के साथ सीधे जरूरतमंदों तक पहुंचता है।",
    },
    donationType: { type: [String], default: ["one-time", "monthly"] },
    impactData: [ImpactSchema],
    causes: [CauseSchema],
    bankDetails: BankDetailsSchema,
    trustInfo: [TrustSchema],
  },
  { timestamps: true }
);

export default mongoose.model("DonationPage", DonationPageSchema);
