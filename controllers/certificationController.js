import Certification from "../models/Certification.js";
import CertificationSettings from "../models/CertificationSettings.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

// =========================
// CREATE CERTIFICATION
// =========================
export const createCertification = async (req, res) => {
  try {
    const {
      certificateTitle,
      shortDescription,
      issuedBy,
      platform,
      year,
      category,
      skillsLearned,
      credentialUrl,
      credentialPdf,
      isVerified,
      isFeatured,
      isActive,
    } = req.body;


    if (isFeatured === "true") {
      await Certification.updateMany(
        { isFeatured: true },
        { isFeatured: false }
      );
    }
    let logoUrl = "";

    if (req.file) {
      const result =
        await cloudinary.uploader.upload(
          req.file.path,
          {
            folder:
              "portfolio/certifications",
          }
        );

      logoUrl =
        result.secure_url;

      fs.unlinkSync(
        req.file.path
      );
    }
    const certification = await Certification.create({
      certificateTitle,
      shortDescription,
      issuedBy,
      platform,
      year,
      category,
      skillsLearned: skillsLearned
        ? skillsLearned.split(",").map((s) => s.trim())
        : [],
      credentialUrl,
      logoImage: logoUrl,
      credentialPdf,
      isVerified: isVerified === "true",
      isFeatured: isFeatured === "true",
      isActive: isActive !== "false",
    });

    res.status(201).json({
      success: true,
      certification,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =========================
// GET ADMIN CERTIFICATIONS
// =========================
export const getAdminCertifications = async (req, res) => {
  try {
    const certifications = await Certification.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      certifications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =========================
// GET SINGLE CERTIFICATION
// =========================
export const getSingleCertification = async (req, res) => {
  try {
    const certification = await Certification.findById(req.params.id);

    if (!certification) {
      return res.status(404).json({
        success: false,
        message: "Certification not found",
      });
    }

    res.status(200).json({
      success: true,
      certification,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =========================
// UPDATE CERTIFICATION
// =========================
export const updateCertification = async (req, res) => {
  try {
    const certification = await Certification.findById(req.params.id);

    if (!certification) {
      return res.status(404).json({
        success: false,
        message: "Certification not found",
      });
    }

    const {
      certificateTitle,
      shortDescription,
      issuedBy,
      platform,
      year,
      category,
      skillsLearned,
      credentialUrl,
      credentialPdf,
      isVerified,
      isFeatured,
      isActive,
    } = req.body;

    if (isFeatured === "true") {
      await Certification.updateMany(
        { isFeatured: true },
        { isFeatured: false }
      );
    }

    certification.certificateTitle =
      certificateTitle || certification.certificateTitle;

    certification.shortDescription =
      shortDescription || certification.shortDescription;

    certification.issuedBy =
      issuedBy || certification.issuedBy;

    certification.platform =
      platform || certification.platform;

    certification.year =
      year || certification.year;

    certification.category =
      category || certification.category;

    certification.skillsLearned =
      skillsLearned
        ? skillsLearned.split(",").map((s) => s.trim())
        : certification.skillsLearned;

    certification.credentialUrl =
      credentialUrl || certification.credentialUrl;

    certification.isVerified =
      isVerified !== undefined
        ? isVerified === "true"
        : certification.isVerified;

    certification.isFeatured =
      isFeatured !== undefined
        ? isFeatured === "true"
        : certification.isFeatured;

    certification.isActive =
      isActive !== undefined
        ? isActive === "true"
        : certification.isActive;

    certification.credentialPdf =
      credentialPdf ||
      certification.credentialPdf;

    if (req.file) {
  const result =
    await cloudinary.uploader.upload(
      req.file.path,
      {
        folder:
          "portfolio/certifications",
      }
    );

  certification.logoImage =
    result.secure_url;

  fs.unlinkSync(
    req.file.path
  );
}
    await certification.save();

    res.status(200).json({
      success: true,
      certification,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =========================
// DELETE CERTIFICATION
// =========================
export const deleteCertification = async (req, res) => {
  try {
    const certification = await Certification.findById(req.params.id);

    if (!certification) {
      return res.status(404).json({
        success: false,
        message: "Certification not found",
      });
    }

    await certification.deleteOne();

    res.status(200).json({
      success: true,
      message: "Certification deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =========================
// PUBLIC CERTIFICATIONS
// =========================
export const getPublicCertifications = async (req, res) => {
  try {
    const certifications = await Certification.find({
      isActive: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      certifications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// =========================
// STATS
// =========================
export const getCertificationStats = async (req, res) => {
  try {
    let settings = await CertificationSettings.findOne();

    if (!settings) {
      settings = await CertificationSettings.create({});
    }

    res.status(200).json({
      success: true,
      settings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const updateCertificationStats = async (req, res) => {
  try {
    let settings = await CertificationSettings.findOne();

    if (!settings) {
      settings = await CertificationSettings.create({});
    }

    settings.verifiedCredentials =
      req.body.verifiedCredentials || settings.verifiedCredentials;

    settings.domainsCovered =
      req.body.domainsCovered || settings.domainsCovered;

    settings.industryPlatforms =
      req.body.industryPlatforms || settings.industryPlatforms;

    settings.learningAcceleration =
      req.body.learningAcceleration || settings.learningAcceleration;

    await settings.save();

    res.status(200).json({
      success: true,
      settings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};