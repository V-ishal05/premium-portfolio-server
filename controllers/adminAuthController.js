import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import AdminUser from "../models/AdminUser.js";
import sendEmail from "../utils/sendEmail.js";

const generateToken = (admin) => {
  return jwt.sign(
    {
      id: admin._id,
      email: admin.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await AdminUser.findOne({ email });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = generateToken(admin);

    res.status(200).json({
      success: true,
      token,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};

export const verifyAdmin = async (req, res) => {
  res.status(200).json({
    success: true,
    admin: req.admin,
  });
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const admin = await AdminUser.findOne({ email });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    admin.otpCode = otp;
    admin.otpExpiry = Date.now() + 10 * 60 * 1000;

    await admin.save();

    await sendEmail(
      admin.email,
      "Portfolio Admin OTP Verification",
      `Your OTP is: ${otp}`
    );

    res.status(200).json({
      success: true,
      message: "OTP sent",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "OTP send failed",
    });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const admin = await AdminUser.findOne({ email });

    if (
      !admin ||
      admin.otpCode !== otp ||
      admin.otpExpiry < Date.now()
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP",
      });
    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    admin.password = hashedPassword;
    admin.otpCode = null;
    admin.otpExpiry = null;

    await admin.save();

    res.status(200).json({
      success: true,
      message: "Password reset successful",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Reset failed",
    });
  }
};