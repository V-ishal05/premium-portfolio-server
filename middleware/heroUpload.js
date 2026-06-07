import multer from "multer";
import path from "path";
import fs from "fs";

const uploadPath = "uploads/hero";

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

const fileFilter = (
  req,
  file,
  cb
) => {
  const allowed =
    /jpeg|jpg|png|webp/;

  const valid = allowed.test(
    path
      .extname(file.originalname)
      .toLowerCase()
  );

  return valid
    ? cb(null, true)
    : cb(
        new Error(
          "Only image files are allowed"
        )
      );
};

const heroUpload = multer({
  storage,
  fileFilter,
});

export default heroUpload;