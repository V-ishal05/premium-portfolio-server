import Hero from "../models/hero.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

// =========================
// PUBLIC HERO
// =========================
export const getHeroContent = async (req, res) => {
  try {
    let hero = await Hero.findOne();

    if (!hero) {
      hero = await Hero.create({
        heroTitle: "Building",
        heroHighlight: "Intelligent",
        introText: "Hi, I'm Vishal Kumar",
        description:
          "Building scalable modern web applications, AI-powered systems, secure backend solutions, and premium recruiter-focused digital experiences.",
        typedRoles: [
          "Full Stack Developer",
          "Cybersecurity Enthusiast",
          "AI Builder",
          "Problem Solver",
        ],
        recruiterButtonText: "Recruiter Access",
      });
    }

    res.status(200).json({
      success: true,
      hero,
    });
  } catch (error) {
    console.error("Hero Fetch Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch hero content",
    });
  }
};

// =========================
// ADMIN HERO
// =========================
export const getAdminHeroContent = async (
  req,
  res
) => {
  try {
    let hero = await Hero.findOne();

    if (!hero) {
      hero = await Hero.create({
        heroTitle: "Building",
        heroHighlight: "Intelligent",
        introText: "Hi, I'm Vishal Kumar",
        description:
          "Building scalable modern web applications, AI-powered systems, secure backend solutions, and premium recruiter-focused digital experiences.",
        typedRoles: [
          "Full Stack Developer",
          "Cybersecurity Enthusiast",
          "AI Builder",
          "Problem Solver",
        ],
        recruiterButtonText: "Recruiter Access",
      });
    }

    res.status(200).json({
      success: true,
      hero,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch admin hero",
    });
  }
};

// =========================
// UPDATE HERO
// =========================
export const updateHeroContent = async (
  req,
  res
) => {
  try {
    let hero = await Hero.findOne();

    if (!hero) {
      hero = await Hero.create({});
    }

    const {
      heroTitle,
      heroHighlight,
      introText,
      description,
      typedRoles,
      recruiterButtonText,
    } = req.body;

    hero.heroTitle =
      heroTitle || hero.heroTitle;

    hero.heroHighlight =
      heroHighlight ||
      hero.heroHighlight;

    hero.introText =
      introText || hero.introText;

    hero.description =
      description || hero.description;

    hero.typedRoles =
      typedRoles || hero.typedRoles;

    hero.recruiterButtonText =
      recruiterButtonText ||
      hero.recruiterButtonText;

    await hero.save();

    res.status(200).json({
      success: true,
      hero,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Hero update failed",
    });
  }
};

// =========================
// UPLOAD HERO IMAGE
// =========================
export const uploadHeroImage = async (
  req,
  res
) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    let hero = await Hero.findOne();

    if (!hero) {
      hero = await Hero.create({});
    }

    // Delete old Cloudinary image
    if (
      hero.profileImage?.public_id
    ) {
      await cloudinary.uploader.destroy(
        hero.profileImage.public_id
      );
    }

    const result =
      await cloudinary.uploader.upload(
        req.file.path,
        {
          folder:
            "portfolio/hero-profile",
        }
      );

    hero.profileImage = {
      url: result.secure_url,
      public_id: result.public_id,
    };

    await hero.save();

    // Delete temp file
    fs.unlinkSync(req.file.path);

    res.status(200).json({
      success: true,
      image:
        hero.profileImage,
    });
  } catch (error) {
    console.error(
      "Hero Image Upload Error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Hero image upload failed",
    });
  }
};