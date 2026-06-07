import About from "../models/About.js";
import Project from "../models/Project.js";
import Certification from "../models/Certification.js";

// ========================================
// DEFAULT ABOUT DOCUMENT
// ========================================

const createDefaultAbout = async () => {
  return await About.create({
    sectionTag: "ABOUT ME",

    heading:
      "Building Secure, Intelligent &",

    highlightText:
      "Scalable Digital Products",

    description:
      "I'm Vishal Kumar, a Full Stack Developer passionate about crafting premium digital experiences.",

    dsaCount: 400,

    timelineTitle:
      "Journey Snapshot",

    timelineItems: [
      {
        tag: "2023 – Present",
        title:
          "B.Tech Computer Science",
        description:
          "Software engineering & development journey.",
      },

      {
        tag: "Full Stack",
        title:
          "Product Engineering",
        description:
          "React, Node.js, APIs, databases.",
      },

      {
        tag: "Cybersecurity",
        title:
          "Secure Development",
        description:
          "Security-first coding mindset.",
      },
    ],
  });
};

// ========================================
// PUBLIC ABOUT
// ========================================

export const getAboutContent =
  async (req, res) => {
    try {
      let about =
        await About.findOne().sort({
          createdAt: 1,
        });

      if (!about) {
        about =
          await createDefaultAbout();
      }

      // Count all projects
      const projectsCount =
        await Project.countDocuments();

      // Count all certifications
      const certificationsCount =
        await Certification.countDocuments();

      res.status(200).json({
        success: true,

        about: {
          ...about.toObject(),

          stats: {
            projects:
              projectsCount,

            certifications:
              certificationsCount,

            dsa:
              about.dsaCount,
          },
        },
      });
    } catch (error) {
      console.error(
        "About Fetch Error:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch about content",
      });
    }
  };

// ========================================
// ADMIN ABOUT
// ========================================

export const getAdminAboutContent =
  async (req, res) => {
    try {
      let about =
        await About.findOne().sort({
          createdAt: 1,
        });

      if (!about) {
        about =
          await createDefaultAbout();
      }

      res.status(200).json({
        success: true,
        about,
      });
    } catch (error) {
      console.error(
        "Admin About Fetch Error:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch admin about",
      });
    }
  };

// ========================================
// UPDATE ABOUT
// ========================================

export const updateAboutContent =
  async (req, res) => {
    try {
      let about =
        await About.findOne().sort({
          createdAt: 1,
        });

      if (!about) {
        about =
          await createDefaultAbout();
      }

      const {
        sectionTag,
        heading,
        highlightText,
        description,
        dsaCount,
        timelineTitle,
        timelineItems,
      } = req.body;

      about.sectionTag =
        sectionTag ??
        about.sectionTag;

      about.heading =
        heading ??
        about.heading;

      about.highlightText =
        highlightText ??
        about.highlightText;

      about.description =
        description ??
        about.description;

      about.dsaCount =
        dsaCount ??
        about.dsaCount;

      about.timelineTitle =
        timelineTitle ??
        about.timelineTitle;

      about.timelineItems =
        timelineItems ??
        about.timelineItems;

      await about.save();

      res.status(200).json({
        success: true,
        message:
          "About content updated successfully",
        about,
      });
    } catch (error) {
      console.error(
        "About Update Error:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          "About update failed",
      });
    }
  };