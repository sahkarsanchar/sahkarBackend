import SocialPartnerPage from "../Models/socialPartnerAndSupport.js";

export const getAllSocialPartnerPages = async (req, res) => {
    try {
        const pages = await SocialPartnerPage.find({});
        res.status(200).json({ success: true, data: pages });
    } catch (err) {
        console.error("Error fetching Social Partner Pages:", err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const getSocialPartnerPageById = async (req, res) => {
    try {
        const { id } = req.params;
        const page = await SocialPartnerPage.findById(id);
        if (!page) {
            return res.status(404).json({ success: false, message: "Page not found" });
        }
        res.status(200).json({ success: true, data: page });
    } catch (err) {
        console.error("Error fetching Social Partner Page:", err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const createSocialPartnerPage = async (req, res) => {
    try {
        const existingPage = await SocialPartnerPage.findOne();

        let updatedPage;

        if (!existingPage) {
            updatedPage = await SocialPartnerPage.create({
                hero: req.body.hero,
                socialPartners: req.body.socialPartners,
                supportInfo: req.body.supportInfo,
                cta: req.body.cta,
                faqs: req.body.faqs,
            });

            return res.status(201).json({
                success: true,
                data: updatedPage,
                message: "Social Partner Page created successfully",
            });
        }
        updatedPage = await SocialPartnerPage.findOneAndUpdate(
            { _id: existingPage._id },
            {
                $set: {
                    hero: req.body.hero,
                    socialPartners: req.body.socialPartners,
                    supportInfo: req.body.supportInfo,
                    cta: req.body.cta,
                    faqs: req.body.faqs,
                }
            },
            { new: true }
        );

        res.status(200).json({
            success: true,
            data: updatedPage,
            message: "Social Partner Page updated successfully",
        });

    } catch (err) {
        console.error("Error creating/updating Social Partner Page:", err);
        res.status(500).json({ success: false, message: "Server Error", error: err.message });
    }
};
