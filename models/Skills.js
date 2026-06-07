import mongoose from "mongoose";

// ========================================
// SKILL CARD SCHEMA
// ========================================

const skillCardSchema =
  new mongoose.Schema(
    {
      icon: {
        type: String,
        required: true,
        trim: true,
      },

      title: {
        type: String,
        required: true,
        trim: true,
      },

      tech: {
        type: String,
        required: true,
        trim: true,
      },
    },
    {
      _id: false,
    }
  );

// ========================================
// PROFICIENCY SCHEMA
// ========================================

const proficiencySchema =
  new mongoose.Schema(
    {
      name: {
        type: String,
        required: true,
        trim: true,
      },

      level: {
        type: Number,
        required: true,
        min: 0,
        max: 100,
      },
    },
    {
      _id: false,
    }
  );

// ========================================
// SKILLS SCHEMA
// ========================================

const skillsSchema =
  new mongoose.Schema(
    {
      sectionTag: {
        type: String,
        required: true,
        default: "TECH STACK",
      },

      heading: {
        type: String,
        required: true,
        default:
          "Technologies Behind My",
      },

      highlightText: {
        type: String,
        required: true,
        default:
          "Product Engineering",
      },

      subtitle: {
        type: String,
        required: true,
        default:
          "A hybrid combination of engineering, security, and AI-driven thinking.",
      },

      skillCards: [
        skillCardSchema,
      ],

      proficiencyTitle: {
        type: String,
        default:
          "Core Expertise",
      },

      proficiency: [
        proficiencySchema,
      ],

      isActive: {
        type: Boolean,
        default: true,
      },
    },
    {
      timestamps: true,
    }
  );

export default mongoose.model(
  "Skills",
  skillsSchema
);