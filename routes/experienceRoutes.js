import express from "express";
import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";
import uploadExperience from "../middleware/uploadExperience.js";

import {
  getAllExperiences,
  getPublicExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
} from "../controllers/experienceController.js";

const router =
  express.Router();

router.get(
  "/experience",
  getPublicExperiences
);

router.get(
  "/admin/experience",
  adminAuthMiddleware,
  getAllExperiences
);

router.post(
  "/admin/experience",
  adminAuthMiddleware,
  uploadExperience.fields([
  {
    name: "logoImage",
    maxCount: 1,
  },
]),
  createExperience
);

router.put(
  "/admin/experience/:id",
  adminAuthMiddleware,
  uploadExperience.fields([
  {
    name: "logoImage",
    maxCount: 1,
  },
]),
  updateExperience
);

router.delete(
  "/admin/experience/:id",
  adminAuthMiddleware,
  deleteExperience
);

export default router;