import express from "express";

import {
  getHeroContent,
  getAdminHeroContent,
  updateHeroContent,
  uploadHeroImage,
} from "../controllers/heroController.js";

import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";
import heroUpload from "../middleware/heroUpload.js";

const router = express.Router();

/*
====================================
PUBLIC ROUTES
====================================
*/

router.get("/", getHeroContent);

/*
====================================
ADMIN ROUTES
====================================
*/

router.get(
  "/admin",
  adminAuthMiddleware,
  getAdminHeroContent
);

router.put(
  "/admin",
  adminAuthMiddleware,
  updateHeroContent
);

router.post(
  "/admin/image",
  adminAuthMiddleware,
  heroUpload.single("profileImage"),
  uploadHeroImage
);

export default router;