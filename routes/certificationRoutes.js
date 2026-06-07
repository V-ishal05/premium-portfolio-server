import express from "express";
import {
  createCertification,
  getAdminCertifications,
  getSingleCertification,
  updateCertification,
  deleteCertification,
  getPublicCertifications,
  getCertificationStats,
  updateCertificationStats,
} from "../controllers/certificationController.js";

import certificationUpload from "../middleware/certificationUpload.js";
import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";

const router = express.Router();


// PUBLIC ROUTES
router.get("/", getPublicCertifications);
router.get("/stats", getCertificationStats);


// ADMIN ROUTES
router.get(
  "/admin/all",
  adminAuthMiddleware,
  getAdminCertifications
);

router.get(
  "/admin/:id",
  adminAuthMiddleware,
  getSingleCertification
);

router.post(
  "/admin/create",
  adminAuthMiddleware,
  certificationUpload.single(
    "logoImage"
  ),
  createCertification
);

router.put(
  "/admin/:id",
  adminAuthMiddleware,
  certificationUpload.single(
    "logoImage"
  ),
  updateCertification
);

router.delete(
  "/admin/:id",
  adminAuthMiddleware,
  deleteCertification
);

router.patch(
  "/admin/stats",
  adminAuthMiddleware,
  updateCertificationStats
);

export default router;