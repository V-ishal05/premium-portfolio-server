import multer from "multer";
import path from "path";
import fs from "fs";

const uploadPath =
  "uploads/leadership";

if (
  !fs.existsSync(
    uploadPath
  )
) {
  fs.mkdirSync(
    uploadPath,
    {
      recursive: true,
    }
  );
}

const storage =
  multer.diskStorage({
    destination: (
      req,
      file,
      cb
    ) => {
      cb(
        null,
        uploadPath
      );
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
          Math.random() *
            1e9
        );

      cb(
        null,
        uniqueName +
          path.extname(
            file.originalname
          )
      );
    },
  });

const fileFilter = (
  req,
  file,
  cb
) => {
  const imageField =
    file.fieldname ===
      "organizationLogo" ||
    file.fieldname.startsWith(
      "galleryImage_"
    );

  const pdfField =
    file.fieldname.startsWith(
      "credentialPdf_"
    );

  /*
    IMAGE VALIDATION
  */
  if (imageField) {
    const allowed =
      /jpeg|jpg|png|webp|svg/;

    const valid =
      allowed.test(
        path
          .extname(
            file.originalname
          )
          .toLowerCase()
      );

    return valid
      ? cb(
          null,
          true
        )
      : cb(
          new Error(
            "Invalid image format"
          )
        );
  }

  /*
    PDF VALIDATION
  */
  if (pdfField) {
    const valid =
      path
        .extname(
          file.originalname
        )
        .toLowerCase() ===
      ".pdf";

    return valid
      ? cb(
          null,
          true
        )
      : cb(
          new Error(
            "Only PDF files allowed"
          )
        );
  }

  cb(null, false);
};

const leadershipUpload =
  multer({
    storage,
    fileFilter,
  });

export default leadershipUpload;