import mongoose from "mongoose";

const adminUserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      default: "Vishal Kumar",
    },

    profileImage: {
      type: String,
      default: "",
    },

    otpCode: {
      type: String,
      default: null,
    },

    otpExpiry: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const AdminUser = mongoose.model("AdminUser", adminUserSchema);

export default AdminUser;