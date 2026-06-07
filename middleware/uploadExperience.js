import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = "uploads/experience";

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, {
    recursive: true,
  });
}

const storage = multer.diskStorage({
  destination: (
    req,
    file,
    cb
  ) => {
    cb(null, uploadDir);
  },

  filename: (
    req,
    file,
    cb
  ) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(
        Math.random() * 1e9
      ) +
      path.extname(
        file.originalname
      );

    cb(null, uniqueName);
  },
});

const fileFilter = (
  req,
  file,
  cb
) => {
  if (
    file.fieldname ===
    "logoImage"
  ) {
    if (
      file.mimetype.startsWith(
        "image/"
      )
    ) {
      cb(null, true);
    } else {
      cb(
        new Error(
          "Logo must be an image."
        )
      );
    }
  }

  else if (
    file.fieldname ===
    "certificatePdf"
  ) {
    if (
      file.mimetype ===
      "application/pdf"
    ) {
      cb(null, true);
    } else {
      cb(
        new Error(
          "Certificate must be PDF."
        )
      );
    }
  }

  else {
    cb(null, false);
  }
};

const uploadExperience =
  multer({
    storage,
    fileFilter,
  });

export default uploadExperience;