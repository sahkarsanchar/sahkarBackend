import { ContactPage } from "../Models/contactModal.js";


export const createContact = async (req, res) => {
    try {
        const data = req.body;

        const contact = await ContactPage.findOneAndUpdate({}, { $set: data },
            {
                new: true,
                upsert: true,
            }
        );
        res.json({ success: true, data: contact });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getContactPage = async (req, res) => {
    try {
        const data = await ContactPage.findOne({});
        res.json({ success: true, data })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}