import PressStatement from "../Models/PressStatement.js";
import fs from "fs";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "uploads", "press");
const BASE_URL = process.env.BASE_URL || "http://localhost:5000";

export const addOrUpdatePressStatement = async (req, res) => {
    try {
        const bodyData = parseNestedForm(req.body);
        if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
        if (req.files && req.files.length > 0) {
            req.files.forEach((file) => {
                const fieldName = file.fieldname;
                const filePath = `${BASE_URL}/uploads/${file.filename}`;
                setDeepValue(bodyData, fieldName, filePath);
            });
        }

        const { pageId } = bodyData;
        if (!pageId)
            return res.status(400).json({ success: false, message: "pageId is required" });

        const existing = await PressStatement.findOne({ pageId });

        if (existing) {
            if (req.files && req.files.length > 0) {
                req.files.forEach((file) => {
                    const fieldName = file.fieldname;
                    const oldFilePath = getDeepValue(existing, fieldName);
                    if (oldFilePath) {
                        const fullPath = path.join(process.cwd(), oldFilePath.replace(/^\//, ""));
                        if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
                    }
                });
            }

            const updated = await PressStatement.findOneAndUpdate(
                { pageId },
                { $set: bodyData },
                { new: true }
            );

            const formatted = addBaseUrlToImages(updated.toObject(), BASE_URL);

            return res.status(200).json({
                success: true,
                message: "Press statement data updated successfully",
                data: formatted,
            });
        }

        const newData = new PressStatement(bodyData);
        await newData.save();

        const formatted = addBaseUrlToImages(newData.toObject(), BASE_URL);

        res.status(201).json({
            success: true,
            message: "Press statement data added successfully",
            data: formatted,
        });
    } catch (error) {
        console.error("Error saving Press Statement:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getPressStatement = async (req, res) => {
    try {
        const { pageId } = req.params;
        const data = await PressStatement.findOne({ pageId });

        if (!data)
            return res.status(404).json({ success: false, message: "No data found" });

        const formatted = data.toObject();
        res.status(200).json({ success: true, data: formatted });
    } catch (error) {
        console.error("Error fetching press statement:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

function parseNestedForm(form) {
    const result = {};
    for (const field in form) {
        setDeepValue(result, field, form[field]);
    }
    return result;
}

function setDeepValue(obj, pathStr, value) {
    const parts = pathStr
        .replace(/\]/g, "")
        .split(/\[/)
        .reduce((acc, cur) => acc.concat(cur.split(".")), []);

    let current = obj;
    for (let i = 0; i < parts.length; i++) {
        const key = parts[i];
        if (i === parts.length - 1) {
            current[key] = value;
        } else {
            if (!current[key]) {
                current[key] = /^\d+$/.test(parts[i + 1]) ? [] : {};
            }
            current = current[key];
        }
    }
}

function getDeepValue(obj, pathStr) {
    try {
        const parts = pathStr
            .replace(/\]/g, "")
            .split(/\[/)
            .reduce((acc, cur) => acc.concat(cur.split(".")), []);

        return parts.reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
    } catch {
        return null;
    }
}

function addBaseUrlToImages(obj, baseUrl) {
    if (Array.isArray(obj)) {
        return obj.map((item) => addBaseUrlToImages(item, baseUrl));
    } else if (obj && typeof obj === "object") {
        const newObj = {};
        for (const key in obj) {
            if (typeof obj[key] === "string" && obj[key].includes("/uploads/")) {
                newObj[key] = `${baseUrl}${obj[key]}`;
            } else {
                newObj[key] = addBaseUrlToImages(obj[key], baseUrl);
            }
        }
        return newObj;
    }
    return obj;
}