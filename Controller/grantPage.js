import GrantPage from "../Models/Projectsanudan.js";

export const createGrantPage = async (req, res) => {
    try {
        const grantPage = await GrantPage.findOneAndUpdate(
            {},
            req.body,
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        res.status(200).json({
            message: "Grant Page created/updated successfully",
            data: grantPage
        });
    } catch (error) {
        console.error("Error creating/updating Grant Page:", error);
        res.status(500).json({ message: "Error creating/updating Grant Page", error });
    }
};


export const getAllGrantPages = async (req, res) => {
    try {
        const pages = await GrantPage.find();
        res.status(200).json({ data: pages });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching Grant Pages", error });
    }
};

export const getGrantPageById = async (req, res) => {
    try {
        const { id } = req.params;
        const page = await GrantPage.findById(id);
        if (!page) return res.status(404).json({ message: "Grant Page not found" });
        res.status(200).json({ data: page });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching Grant Page", error });
    }
};

export const updateGrantPage = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedPage = await GrantPage.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedPage) return res.status(404).json({ message: "Grant Page not found" });
        res.status(200).json({ message: "Grant Page updated successfully", data: updatedPage });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating Grant Page", error });
    }
};

export const deleteGrantPage = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedPage = await GrantPage.findByIdAndDelete(id);
        if (!deletedPage) return res.status(404).json({ message: "Grant Page not found" });
        res.status(200).json({ message: "Grant Page deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting Grant Page", error });
    }
};
