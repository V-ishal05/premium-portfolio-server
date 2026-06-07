import express from "express";
import leadershipUpload from "../middleware/leadershipUpload.js";
import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";

import {
  getLeadership,
  upsertLeadership,
  deleteLeadership,
} from "../controllers/leadershipController.js";

const router = express.Router();

/*
  PUBLIC
*/
router.get("/", getLeadership);

/*
  ADMIN
*/
router.put(
  "/admin",
  adminAuthMiddleware,
  leadershipUpload.any(),
  upsertLeadership
);

router.delete(
  "/admin",
  adminAuthMiddleware,
  deleteLeadership
);

export default router;