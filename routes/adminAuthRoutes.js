import express from "express";
import {
  loginAdmin,
  verifyAdmin,
  forgotPassword,
  resetPassword,
} from "../controllers/adminAuthController.js";

import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.get("/verify", adminAuthMiddleware, verifyAdmin);

export default router;