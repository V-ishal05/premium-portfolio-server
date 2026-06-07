import Leadership from "../models/Leadership.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";


export const getLeadership = async (req, res) => {
  try {
    const leadership =
      await Leadership.findOne();

    if (!leadership) {
      return res.status(404).json({
        success: false,
        message:
          "Leadership content not found",
      });
    }

    res.status(200).json({
      success: true,
      leadership,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message:
        "Failed to fetch leadership content",
      error: error.message,
    });
  }
};

export const upsertLeadership = async (req, res) => {
  try {
    const {
      title,
      description,
      organizationName,
      role,
      duration,
      programsOrganized,
      tags,
      galleryCaptions,
      credentials,
    } = req.body;

    let leadership = await Leadership.findOne();

    const parsedTags = tags
      ? JSON.parse(tags)
      : [];

    const parsedGallery = galleryCaptions
      ? JSON.parse(galleryCaptions)
      : [];

    const parsedCredentials = credentials
      ? JSON.parse(credentials)
      : [];

    const organizationLogo =
      req.files?.find(
        (file) =>
          file.fieldname ===
          "organizationLogo"
      );

    const galleryFileMap = {};

    req.files
      ?.filter((file) =>
        file.fieldname.startsWith(
          "galleryImage_"
        )
      )
      .forEach((file) => {
        const index = Number(
          file.fieldname.replace(
            "galleryImage_",
            ""
          )
        );

        galleryFileMap[index] =
          file;
      });

    let organizationLogoUrl = "";

    if (organizationLogo) {
      const result =
        await cloudinary.uploader.upload(
          organizationLogo.path,
          {
            folder:
              "portfolio/leadership",
          }
        );

      organizationLogoUrl =
        result.secure_url;

      fs.unlinkSync(
        organizationLogo.path
      );
    }

    const galleryImages = [];

    for (
      let index = 0;
      index < parsedGallery.length;
      index++
    ) {
      const item =
        parsedGallery[index];

      let imageUrl =
        item.existingImage || "";

      if (
        galleryFileMap[index]
      ) {
        const result =
          await cloudinary.uploader.upload(
            galleryFileMap[index]
              .path,
            {
              folder:
                "portfolio/leadership/gallery",
            }
          );

        imageUrl =
          result.secure_url;

        fs.unlinkSync(
          galleryFileMap[index]
            .path
        );
      }

      if (imageUrl) {
        galleryImages.push({
          image: imageUrl,
          imageCaptionTitle:
            item.imageCaptionTitle ||
            "",
          imageCaptionSubtitle:
            item.imageCaptionSubtitle ||
            "",
        });
      }
    }

    if (!leadership) {
      leadership =
        await Leadership.create({
          title,
          description,
          organizationName,
          organizationLogo:
            organizationLogoUrl,
          role,
          duration,
          programsOrganized,
          tags: parsedTags,
          galleryImages,
          credentials:
            parsedCredentials.filter(
              (item) =>
                item.title &&
                item.pdfFile
            ),
        });

      return res.status(201).json({
        success: true,
        leadership,
      });
    }

    leadership.title = title;
    leadership.description =
      description;
    leadership.organizationName =
      organizationName;
    leadership.role = role;
    leadership.duration =
      duration;
    leadership.programsOrganized =
      programsOrganized;
    leadership.tags =
      parsedTags;

    if (
      organizationLogoUrl
    ) {
      leadership.organizationLogo =
        organizationLogoUrl;
    }

    leadership.galleryImages =
      galleryImages;

    leadership.credentials =
      parsedCredentials.filter(
        (item) =>
          item.title &&
          item.pdfFile
      );

    await leadership.save();

    res.status(200).json({
      success: true,
      leadership,
    });


  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to save leadership",
      error:
        error.message,
    });


  }
};

export const deleteLeadership =
  async (req, res) => {
    try {
      const leadership =
        await Leadership.findOne();

      if (!leadership) {
        return res.status(404).json({
          success: false,
          message:
            "Leadership content not found",
        });
      }

      await leadership.deleteOne();

      res.status(200).json({
        success: true,
        message:
          "Leadership deleted",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "Delete failed",
        error: error.message,
      });
    }
  };