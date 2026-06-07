import Skills from "../models/Skills.js";

// ========================================
// DEFAULT SKILLS DOCUMENT
// ========================================

const createDefaultSkills =
  async () => {
    return await Skills.create({
      sectionTag: "TECH STACK",

      heading:
        "Technologies Behind My",

      highlightText:
        "Product Engineering",

      subtitle:
        "A hybrid combination of engineering, security, and AI-driven thinking.",

      skillCards: [
        {
          icon: "react",
          title: "Frontend",
          tech:
            "React, JavaScript, HTML, CSS, Bootstrap, Vite",
        },

        {
          icon: "backend",
          title: "Backend",
          tech:
            "Node.js, Express.js, PHP, Java",
        },

        {
          icon: "database",
          title: "Database",
          tech:
            "MySQL, MongoDB, SQL",
        },

        {
          icon: "security",
          title: "Cybersecurity",
          tech:
            "Secure Coding, Auth, Risk Awareness",
        },

        {
          icon: "tools",
          title: "Tools",
          tech:
            "Git, GitHub, VS Code, Postman",
        },

        {
          icon: "ai",
          title: "AI / Emerging",
          tech:
            "Prompt Engineering, Automation, AI Concepts",
        },
      ],

      proficiencyTitle:
        "Core Expertise",

      proficiency: [
        {
          name: "React",
          level: 90,
        },

        {
          name: "Node.js",
          level: 80,
        },

        {
          name: "JavaScript",
          level: 88,
        },

        {
          name: "Cybersecurity",
          level: 75,
        },

        {
          name: "Databases",
          level: 82,
        },
      ],
    });
  };

// ========================================
// PUBLIC SKILLS
// ========================================

export const getSkillsContent =
  async (req, res) => {
    try {
      let skills =
        await Skills.findOne().sort({
          createdAt: 1,
        });

      if (!skills) {
        skills =
          await createDefaultSkills();
      }

      res.status(200).json({
        success: true,
        skills,
      });
    } catch (error) {
      console.error(
        "Skills Fetch Error:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch skills content",
      });
    }
  };

// ========================================
// ADMIN SKILLS
// ========================================

export const getAdminSkillsContent =
  async (req, res) => {
    try {
      let skills =
        await Skills.findOne().sort({
          createdAt: 1,
        });

      if (!skills) {
        skills =
          await createDefaultSkills();
      }

      res.status(200).json({
        success: true,
        skills,
      });
    } catch (error) {
      console.error(
        "Admin Skills Fetch Error:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch admin skills",
      });
    }
  };

// ========================================
// UPDATE SKILLS
// ========================================

export const updateSkillsContent =
  async (req, res) => {
    try {
      let skills =
        await Skills.findOne().sort({
          createdAt: 1,
        });

      if (!skills) {
        skills =
          await createDefaultSkills();
      }

      const {
        sectionTag,
        heading,
        highlightText,
        subtitle,
        skillCards,
        proficiencyTitle,
        proficiency,
      } = req.body;

      skills.sectionTag =
        sectionTag ??
        skills.sectionTag;

      skills.heading =
        heading ??
        skills.heading;

      skills.highlightText =
        highlightText ??
        skills.highlightText;

      skills.subtitle =
        subtitle ??
        skills.subtitle;

      skills.skillCards =
        skillCards ??
        skills.skillCards;

      skills.proficiencyTitle =
        proficiencyTitle ??
        skills.proficiencyTitle;

      skills.proficiency =
        proficiency ??
        skills.proficiency;

      await skills.save();

      res.status(200).json({
        success: true,
        message:
          "Skills updated successfully",
        skills,
      });
    } catch (error) {
      console.error(
        "Skills Update Error:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          "Skills update failed",
      });
    }
  };