import express from "express";
import {
  saveResumeLink,
  getResume,
} from "../controllers/resumeController.js";
import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";

const router = express.Router();

router.get("/", getResume);

router.post(
  "/save",
  adminAuthMiddleware,
  saveResumeLink
);

export default router;