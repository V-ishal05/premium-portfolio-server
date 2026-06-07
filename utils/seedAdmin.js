import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import mongoose from "mongoose";
import AdminUser from "../models/AdminUser.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existingAdmin = await AdminUser.findOne({
      email: "admin@vishalportfolio.com",
    });

    if (existingAdmin) {
      console.log("Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash(
      "Maa@1976",
      10
    );

    await AdminUser.create({
      email: "admin@vishalportfolio.com",
      password: hashedPassword,
    });

    console.log("Admin created successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedAdmin();