import mongoose from "mongoose";

const recruiterInquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    corporateEmail: {
      type: String,
      required: [true, "Corporate email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid corporate email"],
    },

    opportunityType: {
      type: String,
      required: [true, "Opportunity type is required"],
      enum: [
        "Full-Time Role",
        "Internship",
        "Freelance / Contract",
        "Collaboration",
        "Technical Discussion",
      ],
    },

    jobRole: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      maxlength: 150,
    },

    urgency: {
      type: String,
      required: [true, "Urgency is required"],
      enum: ["Low", "Medium", "High", "Immediate"],
    },

    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      minlength: 15,
      maxlength: 3000,
    },

    isRead: {
      type: Boolean,
      default: false,
    },

    isArchived: {
      type: Boolean,
      default: false,
    },

    adminNotes: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const RecruiterInquiry = mongoose.model(
  "RecruiterInquiry",
  recruiterInquirySchema
);

export default RecruiterInquiry;