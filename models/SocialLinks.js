import mongoose from "mongoose";

const socialLinksSchema = new mongoose.Schema(
  {
    github: {
      type: String,
      default: "",
    },

    linkedin: {
      type: String,
      default: "",
    },

    email: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      default: "",
    },

    whatsapp: {
      type: String,
      default: "",
    },

    location: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const SocialLinks = mongoose.model(
  "SocialLinks",
  socialLinksSchema
);

export default SocialLinks;