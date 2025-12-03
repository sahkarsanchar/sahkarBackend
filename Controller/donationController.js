import Donation from "../Models/donationModal.js";
import path from "path";
import fs from "fs";

export const createDonation = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      amount,
      customAmount,
      proofType,
      paymentMethod,
      message,
      transactionNumber,
    } = req.body;

    let screenshotUrl = null;
    if (req.file) {
      screenshotUrl = `/uploads/${req.file.filename}`;
    }

    const finalAmount = customAmount && customAmount > 0 ? customAmount : amount;

    const donation = new Donation({
      name,
      email,
      phone,
      amount: finalAmount,
      customAmount,
      proofType,
      paymentMethod,
      message,
      transactionNumber,
      screenshot: screenshotUrl,
    });

    await donation.save();

    res.status(201).json({
      success: true,
      message: "Donation saved successfully!",
      donation,
    });
  } catch (error) {
    console.error("Error creating donation:", error);
    res.status(400).json({
      success: false,
      message: "Error creating donation",
      error: error.message,
    });
  }
};

export const updateDonationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status field is required",
      });
    }

    const validStatuses = ["pending", "complete", "fake"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status value. Allowed: ${validStatuses.join(", ")}`,
      });
    }

    const donation = await Donation.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!donation) {
      return res
        .status(404)
        .json({ success: false, message: "Donation not found" });
    }

    res.status(200).json({
      success: true,
      message: `Donation status updated to "${status}"`,
      donation,
    });
  } catch (error) {
    console.error("Error updating donation status:", error);
    res.status(500).json({
      success: false,
      message: "Error updating donation status",
      error: error.message,
    });
  }
};

export const getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      total: donations.length,
      donations,
    });
  } catch (error) {
    console.error("Error fetching donations:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching donations",
      error: error.message,
    });
  }
};


export const getDonationById = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) {
      return res
        .status(404)
        .json({ success: false, message: "Donation not found" });
    }
    res.status(200).json({ success: true, donation });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error fetching donation",
      error: error.message,
    });
  }
};

export const deleteDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) {
      return res
        .status(404)
        .json({ success: false, message: "Donation not found" });
    }
    if (donation.screenshot) {
      const filePath = path.join("public", donation.screenshot);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await donation.deleteOne();

    res
      .status(200)
      .json({ success: true, message: "Donation deleted successfully" });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting donation",
      error: error.message,
    });
  }
};