import express from "express";

import {
  getAboutContent,
  getAdminAboutContent,
  updateAboutContent,
} from "../controllers/aboutController.js";

import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";

const router = express.Router();

/*
====================================
PUBLIC ROUTES
====================================
*/

router.get("/", getAboutContent);

/*
====================================
ADMIN ROUTES
====================================
*/

router.get(
  "/admin",
  adminAuthMiddleware,
  getAdminAboutContent
);

router.put(
  "/admin",
  adminAuthMiddleware,
  updateAboutContent
);

export default router;