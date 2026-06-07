import express from "express";
import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";
import educationUpload from "../middleware/educationUpload.js";

import {
  createEducation,
  getAdminEducation,
  updateEducation,
  deleteEducation,
  getPublicEducation,
  getHighlights,
  createHighlight,
  updateHighlight,
  deleteHighlight,
} from "../controllers/educationController.js";

const router = express.Router();


// PUBLIC
router.get("/", getPublicEducation);
router.get("/highlights", getHighlights);


// ADMIN EDUCATION
router.get(
  "/admin/all",
  adminAuthMiddleware,
  getAdminEducation
);

router.post(
  "/admin/create",
  adminAuthMiddleware,
  educationUpload.fields([
  { name: "logoImage", maxCount: 1 },
]),
  createEducation
);

router.put(
  "/admin/:id",
  adminAuthMiddleware,
  educationUpload.fields([
  { name: "logoImage", maxCount: 1 },
]),
  updateEducation
);

router.delete(
  "/admin/:id",
  adminAuthMiddleware,
  deleteEducation
);


// ADMIN HIGHLIGHTS
router.post(
  "/admin/highlights",
  adminAuthMiddleware,
  createHighlight
);
router.put(
  "/admin/highlights/:id",
  adminAuthMiddleware,
  updateHighlight
);
router.delete(
  "/admin/highlights/:id",
  adminAuthMiddleware,
  deleteHighlight
);

export default router;