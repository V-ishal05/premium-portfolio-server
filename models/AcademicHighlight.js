import mongoose from "mongoose";

const academicHighlightSchema =
  new mongoose.Schema(
    {
      highlightText: {
        type: String,
        required: true,
        trim: true,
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

export default mongoose.model(
  "AcademicHighlight",
  academicHighlightSchema
);