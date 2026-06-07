import express from "express";

import {
  getSkillsContent,
  getAdminSkillsContent,
  updateSkillsContent,
} from "../controllers/skillsController.js";

import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";

const router = express.Router();

/*
====================================
PUBLIC ROUTES
====================================
*/

router.get(
  "/",
  getSkillsContent
);

/*
====================================
ADMIN ROUTES
====================================
*/

router.get(
  "/admin",
  adminAuthMiddleware,
  getAdminSkillsContent
);

router.put(
  "/admin",
  adminAuthMiddleware,
  updateSkillsContent
);

export default router;