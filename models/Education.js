import mongoose from "mongoose";

const educationSchema = new mongoose.Schema(
  {
    educationType: {
      type: String,
      enum: ["featured", "standard"],
      default: "standard",
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    institutionName: {
      type: String,
      required: true,
      trim: true,
    },

    affiliation: {
      type: String,
      default: "",
      trim: true,
    },

    programOrStream: {
      type: String,
      default: "",
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    statusLabel: {
      type: String,
      required: true,
      trim: true,
    },

    completionText: {
      type: String,
      required: true,
      trim: true,
    },

    scoreType: {
      type: String,
      enum: ["CGPA", "Percentage"],
      required: true,
    },

    scoreValue: {
      type: String,
      required: true,
      trim: true,
    },

    year: {
      type: String,
      required: true,
    },

    documentPdf: {
      type: String,
      required: true,
    },

    logoImage: {
      type: String,
      required: true,
    },

    displayOrder: {
      type: Number,
      default: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Education",
  educationSchema
);