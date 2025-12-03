import { Addpage } from "../Models/AddPage.js";
import fs from "fs";
import path from "path";

export const addPage = async (req, res) => {
    try {
        const { page_title, page_heading, header_text_color, content } = req.body;
        const banner_image = req.file ? req.file.filename : null;
        const imagUrl = `${process.env.IMAGEURI}/${banner_image}`
        if (!page_title) {
            return res.status(400).json({ msg: "Page title is required" });
        }
        const existPage = await Addpage.findOne({ pagetitle: page_title });
        if (existPage) {
            return res.status(400).json({ msg: "This page already exists" });
        }

        const newPage = new Addpage({
            pagetitle: page_title,
            pageheading: page_heading,
            bannerimage: imagUrl,
            headertextcolor: header_text_color,
            content
        });

        await newPage.save();

        res.status(201).json({ msg: "Page created successfully", page: newPage });
    } catch (error) {
        console.error("Error while creating page:", error);
        res.status(500).json({ msg: "Server error", error: error.message });
    }
};

export const showAllPages = async (req, res) => {

    try {
        const pages = await Addpage.find({

        }).sort({ createdAt: -1 })
        res.status(201).json({ page: pages })
    } catch (error) {

    }
}

export const updatePages = async (req, res) => {
    try {
        const { id } = req.params;
        const { pagetitle, pageheading, headertextcolor, content } = req.body;

        const existingPage = await Addpage.findById(id);
        if (!existingPage) {
            return res.status(404).json({ msg: "nahi mil raha Hai" })
        }
        const updateData = {
            pagetitle,
            pageheading,
            headertextcolor,
            content,
        };
        if (req.file) {
            const banner_image = req.file.filename;
            const imageUrl = `${process.env.IMAGEURI}/${banner_image}`;
            if (existingPage.bannerimage) {
                try {
                    const oldFile = existingPage.bannerimage.split("/").pop();
                    const oldPath = path.join(process.cwd(), "uploads", oldFile);

                    console.log("🗂️ Trying to delete old image:", oldPath);

                    if (fs.existsSync(oldPath)) {
                        fs.unlinkSync(oldPath);
                        console.log("🗑️ Old image deleted successfully!");
                    } else {
                        console.log("⚠️ Old image not found at:", oldPath);
                    }
                } catch (err) {
                    console.warn("⚠️ Error removing old image:", err.message);
                }
            }

            updateData.bannerimage = imageUrl;
        }
        const updatePages = await Addpage.findByIdAndUpdate(id, updateData, { new: true });
        return res.status(200).json({ msg: "Updated Success" })
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error" });
    }
}

export const getPageByTitle = async (req, res) => {
    try {
        const { title } = req.params;

        if (!title) {
            return res.status(400).json({ msg: "Page title is required" });
        }

        const page = await Addpage.findOne({ pagetitle: title });

        if (!page) {
            return res.status(404).json({ msg: "Page not found" });
        }

        res.status(200).json({ page });
    } catch (error) {
        console.error("Error fetching page:", error);
        res.status(500).json({ msg: "Server error", error: error.message });
    }
};


export const deletePageById = async (req, res) => {
  try {
    const { id } = req.params;

    // 🔍 Step 1: Check if page exists
    const page = await Addpage.findById(id);
    if (!page) {
      return res.status(404).json({ success: false, msg: "Page not found" });
    }

    // 🧹 Step 2: Delete associated image (if any)
    if (page.bannerimage) {
      try {
        const oldFile = page.bannerimage.split("/").pop(); // get file name
        const oldPath = path.join(process.cwd(), "uploads", oldFile);

        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
          console.log("🗑️ Old banner image deleted:", oldFile);
        } else {
          console.log("⚠️ Image not found at:", oldPath);
        }
      } catch (err) {
        console.warn("⚠️ Error deleting image:", err.message);
      }
    }

    // 🧾 Step 3: Delete the page document
    await Addpage.findByIdAndDelete(id);

    // ✅ Step 4: Respond success
    res.status(200).json({ success: true, msg: "Page deleted successfully" });

  } catch (error) {
    console.error("❌ Error deleting page:", error);
    res.status(500).json({ success: false, msg: "Server error", error: error.message });
  }
};