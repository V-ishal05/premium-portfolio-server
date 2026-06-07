import bcrypt from "bcryptjs";
import AdminUser from "../models/AdminUser.js";

export const getAdminProfile = async (
  req,
  res
) => {
  try {
    const admin =
      await AdminUser.findById(
        req.admin.id
      ).select("-password");

    res.status(200).json({
      success: true,
      data: admin,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message:
        "Failed to fetch profile",
    });
  }
};

export const updateAdminProfile =
  async (req, res) => {
    try {
      const { name, email } =
        req.body;

      const admin =
        await AdminUser.findById(
          req.admin.id
        );

      if (!admin) {
        return res.status(404).json({
          success: false,
          message:
            "Admin not found",
        });
      }

      admin.name = name;
      admin.email = email;

      await admin.save();

      res.status(200).json({
        success: true,
        message:
          "Profile updated",
        data: admin,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "Profile update failed",
      });
    }
  };

export const changePassword =
  async (req, res) => {
    try {
      const {
        currentPassword,
        newPassword,
      } = req.body;

      const admin =
        await AdminUser.findById(
          req.admin.id
        );

      const isMatch =
        await bcrypt.compare(
          currentPassword,
          admin.password
        );

      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message:
            "Current password is incorrect",
        });
      }

      admin.password =
        await bcrypt.hash(
          newPassword,
          10
        );

      await admin.save();

      res.status(200).json({
        success: true,
        message:
          "Password updated successfully",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "Password update failed",
      });
    }
  };