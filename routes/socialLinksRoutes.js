import express from "express";

import {
  getSocialLinks,
  updateSocialLinks,
} from "../controllers/socialLinksController.js";

import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";

const router = express.Router();

/*
====================================
PUBLIC ROUTES
====================================
*/

router.get("/", getSocialLinks);

/*
====================================
ADMIN ROUTES
====================================
*/

router.put(
  "/admin",
  adminAuthMiddleware,
  updateSocialLinks
);

export default router;