import DonationPage from "../Models/DonationPage.js";

export const saveDonationPage = async (req, res) => {
    try {
        const data = req.body;
        let donationPage = await DonationPage.findOne();

        if (donationPage) {
            donationPage.set(data);
            await donationPage.save();
            return res.status(200).json({ success: true, message: "Updated successfully", donationPage });
        } else {
            donationPage = new DonationPage(data);
            await donationPage.save();
            return res.status(201).json({ success: true, message: "Created successfully", donationPage });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getDonationPage = async (req, res) => {
    try {
        const donationPage = await DonationPage.findOne();
        res.status(200).json({ success: true, donationPage });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
