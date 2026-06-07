import mongoose from "mongoose";

const heroSchema = new mongoose.Schema(
  {
    heroTitle: {
      type: String,
      required: true,
      trim: true,
    },

    heroHighlight: {
      type: String,
      required: true,
      trim: true,
    },

    introText: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    typedRoles: [
      {
        type: String,
        trim: true,
      },
    ],

    recruiterButtonText: {
      type: String,
      default: "Recruiter Access",
    },

    profileImage: {
  url: String,
  public_id: String,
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
  "Hero",
  heroSchema
);