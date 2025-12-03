import fs from "fs";
import path from "path";
import Publication from "../Models/Publication.js";

const deleteOldFile = (fileUrl) => {
    if (!fileUrl) return;
    try {
        const filePath = fileUrl.replace(process.env.IMAGEURI + "/", "");
        const fullPath = path.resolve(filePath);
        if (fs.existsSync(fullPath)) {
            fs.unlinkSync(fullPath);
            console.log("🗑️ Deleted old file:", fullPath);
        }
    } catch (err) {
        console.error("⚠️ Error deleting file:", err.message);
    }
};

export const savePublication = async (req, res) => {
    try {
        let data = req.body;

        if (typeof data.hero === "string") data.hero = JSON.parse(data.hero);
        if (typeof data.stats === "string") data.stats = JSON.parse(data.stats);
        if (typeof data.magazines === "string") data.magazines = JSON.parse(data.magazines);

        let publication = await Publication.findOne();

        if (req.files && req.files.length > 0) {
            req.files.forEach((file) => {
                const match = file.fieldname.match(/magazines\[(\d+)\]\[file\]/);
                if (match) {
                    const index = parseInt(match[1]);
                    const fileUrl = `${process.env.IMAGEURI}/${file.path.replace(/\\/g, "/")}`;

                    if (publication && publication.magazines && publication.magazines[index]?.file) {
                        deleteOldFile(publication.magazines[index].file);
                    }

                    if (!data.magazines[index]) data.magazines[index] = {};
                    data.magazines[index].file = fileUrl;
                }
            });
        }

        if (data.magazines && Array.isArray(data.magazines)) {
            data.magazines = data.magazines.map((m) => ({
                ...m,
                topics:
                    typeof m.topics === "string"
                        ? m.topics.split(",").map((t) => t.trim())
                        : Array.isArray(m.topics)
                            ? m.topics
                            : [],
            }));
        }

        if (publication) {
            await Publication.findByIdAndUpdate(publication._id, data, { new: true });
            return res.json({ success: true, message: "Publication updated successfully!" });
        } else {
            await Publication.create(data);
            return res.json({ success: true, message: "Publication added successfully!" });
        }
    } catch (error) {
        console.error("❌ Error saving publication:", error);
        res.status(500).json({ success: false, message: "Server Error while saving publication" });
    }
};

export const getPublication = async (req, res) => {
    try {
        const publication = await Publication.findOne();
        res.json({ success: true, data: publication });
    } catch (error) {
        console.error("Error fetching publication:", error);
        res.status(500).json({ success: false, message: "Failed to fetch publication" });
    }
};

export const updatePublication = async (req, res) => {
    try {
        console.log(req.body.magazines);
        const existing = await Publication.findById(req.params.id);
        if (!existing) {
            return res.status(404).json({ success: false, message: "Publication not found" });
        }

        let data = req.body;
        if (typeof data.hero === "string") data.hero = JSON.parse(data.hero);
        if (typeof data.stats === "string") data.stats = JSON.parse(data.stats);
        if (typeof data.magazines === "string") data.magazines = JSON.parse(data.magazines);

        const mergedMagazines = existing.magazines.map((oldMag, i) => {
            const newMag = data.magazines?.[i] || {};
            return {
                _id: oldMag._id,
                title: newMag.title || oldMag.title,
                description: newMag.description || oldMag.description,
                date: newMag.date || oldMag.date,
                pages: newMag.pages || oldMag.pages,
                highlights: newMag.highlights?.length ? newMag.highlights : oldMag.highlights,
                coverColor: newMag.coverColor || oldMag.coverColor,
                file: oldMag.file,
                file: oldMag.file,
                topics:
                    newMag.topics?.length
                        ? Array.isArray(newMag.topics)
                            ? newMag.topics
                            : newMag.topics.split(",").map((t) => t.trim())
                        : oldMag.topics || [],
            };
        });

        if (data.magazines && data.magazines.length > mergedMagazines.length) {
            for (let i = mergedMagazines.length; i < data.magazines.length; i++) {
                mergedMagazines.push(data.magazines[i]);
            }
        }
        if (req.files && req.files.length > 0) {
            req.files.forEach((file) => {
                const match = file.fieldname.match(/magazines\[(\d+)\]\[file\]/);
                if (match) {
                    const index = parseInt(match[1]);
                    const fileUrl = `${process.env.IMAGEURI}/${file.path.replace(/\\/g, "/")}`;
                    const magId = mergedMagazines[index]?._id;

                    console.log("📘 Updating magazine:", magId?.toString() || "New item");
                    if (mergedMagazines[index]?.file) {
                        deleteOldFile(mergedMagazines[index].file);
                    }
                    mergedMagazines[index].file = fileUrl;
                }
            });
        }
        data.magazines = mergedMagazines;

        await Publication.findByIdAndUpdate(req.params.id, data, { new: true });

        res.json({ success: true, message: "Publication updated successfully!" });
    } catch (error) {
        console.error("❌ Error updating publication:", error);
        res.status(500).json({ success: false, message: "Error updating publication" });
    }
};