import HumareKaam from "../Models/CmsPage.js";

export const addHumareKaam = async (req, res) => {
    try {

        const { pageId } = req.body;
        let sections = req.body.sections;

        if (!pageId) {
            return res.status(400).json({ success: false, message: "pageId is required" });
        }

        // Parse sections if it comes as a string
        if (typeof sections === "string") {
            sections = JSON.parse(sections);
        }

        // Normalize and assign uploaded images
        if (req.files && req.files.length > 0) {
            req.files.forEach((file, index) => {
                if (sections[index]) {
                    sections[index].image = file.filename;
                }
            });
        }

        // Convert image fields (empty objects) into empty strings if no image uploaded
        sections = sections.map((sec) => ({
            ...sec,
            image: typeof sec.image === "string" ? sec.image : "",
        }));

        // Save to MongoDB
        const newPage = new HumareKaam({ pageId, sections });
        await newPage.save();

        res.json({
            success: true,
            message: "Page created successfully",
            data: newPage,
        });
    } catch (err) {
        console.error("❌ Error adding page:", err);
        res.status(500).json({
            success: false,
            message: "Server error",
            error: err.message,
        });
    }
};


export const getHumareKaamByPageId = async (req, res) => {
    try {
        const { pageId } = req.params;
        if (!pageId) {
            return res.status(400).json({ success: false, message: "pageId is required" });
        }
        const pageData = await HumareKaam.find({ pageId });
        if (!pageData) {
            return res.status(404).json({ success: false, message: "No page found with this ID" });
        }
        res.json({
            success: true,
            message: "Page data fetched successfully",
            data: pageData,
        });
    } catch (error) {
        console.error("❌ Error fetching page data:", error);
        res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message,
        });
    }
};

export const updateHumareKaamById = async (req, res) => {
    try {
        const { pageId } = req.params;
        let { sections } = req.body;

        if (typeof sections === "string") sections = JSON.parse(sections);

        const existingPage = await HumareKaam.findOne({ pageId });
        if (!existingPage) {
            return res.status(404).json({ success: false, message: "Page not found" });
        }
        if (req.files && req.files.length > 0) {
            req.files.forEach((file, index) => {
                if (sections[index]) {
                    const oldImage = existingPage.sections[index]?.image;
                    if (oldImage) {
                        const oldPath = path.join("uploads", oldImage);
                        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
                    }
                    sections[index].image = file.filename;
                }
            });
        } else {
            sections = sections.map((sec, i) => ({
                ...sec,
                image: sec.image || existingPage.sections[i]?.image || "",
            }));
        }

        existingPage.sections = sections;
        await existingPage.save();

        res.json({
            success: true,
            message: "Page updated successfully",
            data: existingPage,
        });
    } catch (err) {
        console.error("❌ Error updating page:", err);
        res.status(500).json({ success: false, message: "Server error", error: err.message });
    }
};

export const deleteHumarekaamById = async (req, res) => {
  try {
    const { sectionId } = req.params;
    const pageData = await HumareKaam.findOne({ "sections._id": sectionId });

    if (!pageData) {
      return res.status(404).json({ success: false, message: "Section not found" });
    }

    pageData.sections = pageData.sections.filter(
      (section) => section._id.toString() !== sectionId
    );

    await pageData.save();

    res.json({ success: true, message: "Section deleted successfully", data: pageData });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};
