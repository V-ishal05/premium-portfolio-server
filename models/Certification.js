import mongoose from "mongoose";

const certificationSchema = new mongoose.Schema(
  {
    certificateTitle: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },

    shortDescription: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },

    issuedBy: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },

    platform: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },

    year: {
      type: Number,
      required: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    skillsLearned: [
      {
        type: String,
        trim: true,
      },
    ],

    credentialPdf: {
      type: String,
      required: true,
    },

    credentialUrl: {
      type: String,
      default: "",
    },

    logoImage: {
      type: String,
      required: true,
    },

    isVerified: {
      type: Boolean,
      default: true,
    },

    isFeatured: {
      type: Boolean,
      default: false,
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

export default mongoose.model("Certification", certificationSchema);