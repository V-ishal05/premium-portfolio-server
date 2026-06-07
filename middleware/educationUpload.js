import multer from "multer";
import path from "path";
import fs from "fs";

const uploadPath = "uploads/education";

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, {
    recursive: true,
  });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9);

    cb(
      null,
      uniqueName +
        path.extname(file.originalname)
    );
  },
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === "logoImage") {
    const allowed = /jpeg|jpg|png|webp|svg/;

    const valid = allowed.test(
      path
        .extname(file.originalname)
        .toLowerCase()
    );

    return valid
      ? cb(null, true)
      : cb(new Error("Invalid logo"));
  }

  if (file.fieldname === "documentPdf") {
    const valid =
      path.extname(
        file.originalname
      ).toLowerCase() === ".pdf";

    return valid
      ? cb(null, true)
      : cb(new Error("Only PDF allowed"));
  }

  cb(null, false);
};

const educationUpload = multer({
  storage,
  fileFilter,
});

export default educationUpload;