import express from "express";

import {
  getDashboardAnalytics,
  trackPortfolioView,
  trackRecruiterVisit,
  trackResumeDownload,
} from "../controllers/analyticsController.js";

import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";

const router =
  express.Router();

router.get(
  "/dashboard",
  adminAuthMiddleware,
  getDashboardAnalytics
);

router.post(
  "/portfolio-view",
  trackPortfolioView
);

router.post(
  "/recruiter-visit",
  trackRecruiterVisit
);

router.post(
  "/resume-download",
  trackResumeDownload
);

export default router;