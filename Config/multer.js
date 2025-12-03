import multer from "multer";
import path from "path";
import fs from "fs";

// Upload directory
const uploadDir = "uploads";

// Create folder if not exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage engine
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // where to store files
  },
  filename: (req, file, cb) => {
    const uniqueSuffix =
      Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, uniqueSuffix + ext); // unique file name
  },
});

// File filter for image + video + pdf
const fileFilter = (req, file, cb) => {
  console.log("Uploading:", file.mimetype);

  const allowed =
    file.mimetype.startsWith("image/") ||
    file.mimetype.startsWith("video/") ||
    file.mimetype === "application/pdf";

  if (allowed) {
    cb(null, true);
  } else {
    cb(new Error("Only image, video, or PDF files are allowed!"), false);
  }
};

// Export multer instance
export const upload = multer({
  storage,
  fileFilter,
});
