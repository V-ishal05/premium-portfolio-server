import mongoose from "mongoose";

const timelineItemSchema =
  new mongoose.Schema(
    {
      tag: {
        type: String,
        trim: true,
      },

      title: {
        type: String,
        trim: true,
      },

      description: {
        type: String,
        trim: true,
      },
    },
    {
      _id: false,
    }
  );

const aboutSchema =
  new mongoose.Schema(
    {
      sectionTag: {
        type: String,
        required: true,
        default: "ABOUT ME",
      },

      heading: {
        type: String,
        required: true,
      },

      highlightText: {
        type: String,
        required: true,
      },

      description: {
        type: String,
        required: true,
      },

      dsaCount: {
        type: Number,
        default: 400,
      },

      timelineTitle: {
        type: String,
        default:
          "Journey Snapshot",
      },

      timelineItems: [
        timelineItemSchema,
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
  "About",
  aboutSchema
);