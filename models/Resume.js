import mongoose from "mongoose";

const resumeSchema =
  new mongoose.Schema(
    {
      title: {
        type: String,
        default: "Latest Resume",
      },

      resumeUrl: {
        type: String,
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

const Resume = mongoose.model(
  "Resume",
  resumeSchema
);

export default Resume;