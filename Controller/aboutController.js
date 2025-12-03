import AboutPage from "../Models/aboutModel.js";

export const saveAboutPage = async (req, res) => {
    try {
        const formData = req.body;
        let aboutPage = await AboutPage.findOne();

        if (aboutPage) {
            aboutPage = await AboutPage.findByIdAndUpdate(
                aboutPage._id,
                { $set: formData },
                { new: true }
            );
            return res.status(200).json({
                success: true,
                message: "About page updated successfully",
                data: aboutPage,
            });
        } else {
            const newAbout = new AboutPage(formData);
            await newAbout.save();
            return res.status(201).json({
                success: true,
                message: "About page created successfully",
                data: newAbout,
            });
        }
    } catch (error) {
        console.error("Error saving About Page:", error);
        res.status(500).json({
            success: false,
            message: "Server error while saving About Page",
            error: error.message,
        });
    }
};

export const getAboutPage = async (req, res) => {
    try {
        const aboutPage = await AboutPage.findOne();

        if (!aboutPage) {
            return res.status(404).json({
                success: false,
                message: "No About Page found",
            });
        }

        res.status(200).json({
            success: true,
            data: aboutPage,
        });
    } catch (error) {
        console.error("Error fetching About Page:", error);
        res.status(500).json({
            success: false,
            message: "Server error while fetching About Page",
            error: error.message,
        });
    }
};

export const updateAboutPage = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await AboutPage.findByIdAndUpdate(id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!updated) {
            return res.status(404).json({ success: false, message: "About page not found" });
        }

        res.status(200).json({
            success: true,
            data: updated,
            message: "About page updated successfully!",
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server error while updating" });
    }
};