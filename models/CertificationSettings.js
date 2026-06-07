import mongoose from "mongoose";

const certificationSettingsSchema = new mongoose.Schema(
  {
    verifiedCredentials: {
      type: String,
      default: "12",
    },

    domainsCovered: {
      type: String,
      default: "5+",
    },

    industryPlatforms: {
      type: String,
      default: "6+",
    },

    learningAcceleration: {
      type: String,
      default: "2025",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "CertificationSettings",
  certificationSettingsSchema
);