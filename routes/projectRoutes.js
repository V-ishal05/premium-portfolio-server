import express from "express";
import {
  createProject,
  getAllProjects,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";

import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";

const router = express.Router();

/* PUBLIC */
router.get("/projects", getAllProjects);

/* ADMIN PROTECTED */
router.post(
  "/admin/projects",
  adminAuthMiddleware,
  createProject
);

router.get(
  "/admin/projects",
  adminAuthMiddleware,
  getAllProjects
);

router.put(
  "/admin/projects/:id",
  adminAuthMiddleware,
  updateProject
);

router.delete(
  "/admin/projects/:id",
  adminAuthMiddleware,
  deleteProject
);

export default router;