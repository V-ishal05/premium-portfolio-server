import express from "express";

import {
  getAdminProfile,
  updateAdminProfile,
  changePassword,
} from "../controllers/adminSettingsController.js";

import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";

const router =
  express.Router();

router.get(
  "/profile",
  adminAuthMiddleware,
  getAdminProfile
);

router.put(
  "/profile",
  adminAuthMiddleware,
  updateAdminProfile
);

router.put(
  "/password",
  adminAuthMiddleware,
  changePassword
);

export default router;