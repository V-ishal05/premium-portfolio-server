import Experience from "../models/Experience.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";
export const getAllExperiences =
  async (req, res) => {
    try {
      const experiences =
        await Experience.find()
          .sort({
            displayOrder: 1,
            createdAt: -1,
          });

      res.json({
        success: true,
        experiences,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "Failed to fetch experiences.",
      });
    }
  };

export const getPublicExperiences =
  async (req, res) => {
    try {
      const experiences =
        await Experience.find().sort({
          displayOrder: 1,
          createdAt: -1,
        });

      res.json({
        success: true,
        experiences,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "Failed to fetch public experiences.",
      });
    }
  };

export const createExperience =
  async (req, res) => {
    try {
      const {
        title,
        companyName,
        role,
        subtitle,
        description,
        skills,
        duration,
        modeOrLocation,
        experienceCategory,
        buttonText,
        experienceDisplayType,
        certificatePdf,
        displayOrder,
        isActive,
      } = req.body;

      if (
        experienceDisplayType ===
        "featured"
      ) {
        await Experience.updateMany(
          {
            experienceDisplayType:
              "featured",
          },
          {
            experienceDisplayType:
              "standard",
          }
        );
      }
      const result =
        await cloudinary.uploader.upload(
          req.files.logoImage[0].path,
          {
            folder:
              "portfolio/experience",
          }
        );

      fs.unlinkSync(
        req.files.logoImage[0].path
      );
      const experience =
        await Experience.create({
          title,
          companyName,
          role,
          subtitle,
          description,
          skills: JSON.parse(
            skills
          ),
          duration,
          modeOrLocation,
          experienceCategory,
          buttonText,
          experienceDisplayType,
          displayOrder,
          isActive:
            isActive === "true",
          logoImage:
            result.secure_url,
          certificatePdf,
        });

      res.status(201).json({
        success: true,
        experience,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to create experience.",
      });
    }
  };

export const updateExperience =
  async (req, res) => {
    try {
      const {
        title,
        companyName,
        role,
        subtitle,
        description,
        skills,
        duration,
        modeOrLocation,
        experienceCategory,
        buttonText,
        experienceDisplayType,
        certificatePdf,
        displayOrder,
        isActive,
      } = req.body;

      const existing =
        await Experience.findById(
          req.params.id
        );

      if (!existing) {
        return res.status(404).json({
          success: false,
          message:
            "Experience not found.",
        });
      }

      if (
        experienceDisplayType ===
        "featured"
      ) {
        await Experience.updateMany(
          {
            _id: {
              $ne: req.params.id,
            },
            experienceDisplayType:
              "featured",
          },
          {
            experienceDisplayType:
              "standard",
          }
        );
      }

      existing.title = title;
      existing.companyName =
        companyName;
      existing.role = role;
      existing.subtitle =
        subtitle;
      existing.description =
        description;
      existing.skills =
        JSON.parse(skills);
      existing.duration =
        duration;
      existing.modeOrLocation =
        modeOrLocation;
      existing.experienceCategory =
        experienceCategory;
      existing.buttonText =
        buttonText;
      existing.experienceDisplayType =
        experienceDisplayType;
      existing.displayOrder =
        displayOrder;
      existing.isActive =
        isActive === "true";

      if (
        req.files.logoImage?.[0]
      ) {
        const result =
          await cloudinary.uploader.upload(
            req.files.logoImage[0].path,
            {
              folder:
                "portfolio/experience",
            }
          );

        existing.logoImage =
          result.secure_url;

        fs.unlinkSync(
          req.files.logoImage[0].path
        );
      }
      existing.certificatePdf =
        certificatePdf ||
        existing.certificatePdf;


      await existing.save();

      res.json({
        success: true,
        experience: existing,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to update experience.",
      });
    }
  };

export const deleteExperience =
  async (req, res) => {
    try {
      await Experience.findByIdAndDelete(
        req.params.id
      );

      res.json({
        success: true,
        message:
          "Experience deleted.",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "Failed to delete experience.",
      });
    }
  };