import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    companyName: {
      type: String,
      required: true,
      trim: true,
    },

    role: {
      type: String,
      required: true,
      trim: true,
    },

    subtitle: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    skills: [
      {
        type: String,
        trim: true,
      },
    ],

    duration: {
      type: String,
      required: true,
      trim: true,
    },

    modeOrLocation: {
      type: String,
      required: true,
      trim: true,
    },

    experienceCategory: {
      type: String,
      required: true,
      trim: true,
    },

    buttonText: {
      type: String,
      default: "View Certificate",
    },

    logoImage: {
      type: String,
      required: true,
    },

    certificatePdf: {
      type: String,
      required: true,
    },

    experienceDisplayType: {
      type: String,
      enum: ["featured", "standard"],
      default: "standard",
    },

    displayOrder: {
      type: Number,
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Experience =
  mongoose.model(
    "Experience",
    experienceSchema
  );

export default Experience;