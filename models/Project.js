import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    projectType: {
      type: String,
      enum: ["flagship", "architecture"],
      required: true,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    shortDescription: {
      type: String,
      required: true,
      trim: true,
    },

    techStack: [
      {
        type: String,
        trim: true,
      },
    ],

    liveDemoLink: {
      type: String,
      default: "",
    },

    githubLink: {
      type: String,
      default: "",
    },

    modalTitle: {
      type: String,
      required: true,
      trim: true,
    },

    challenge: {
      type: String,
      required: true,
      trim: true,
    },

    architecture: {
      type: String,
      required: true,
      trim: true,
    },

    impactMetrics: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;