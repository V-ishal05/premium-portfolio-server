import express from "express";
import {
  createRecruiterInquiry,
  getAllRecruiterInquiries,
  getRecruiterInquiryById,
  markRecruiterInquiryRead,
  archiveRecruiterInquiry,
  updateRecruiterInquiryNotes,
  deleteRecruiterInquiry,
} from "../controllers/recruiterInquiryController.js";

import adminAuthMiddleware from "../middleware/adminAuthMiddleware.js";

const router = express.Router();

/* PUBLIC ROUTE */
router.post("/recruiter/inquiry", createRecruiterInquiry);

/* ADMIN ROUTES */
router.get(
  "/admin/messages",
  adminAuthMiddleware,
  getAllRecruiterInquiries
);

router.get(
  "/admin/messages/:id",
  adminAuthMiddleware,
  getRecruiterInquiryById
);

router.patch(
  "/admin/messages/:id/read",
  adminAuthMiddleware,
  markRecruiterInquiryRead
);

router.patch(
  "/admin/messages/:id/archive",
  adminAuthMiddleware,
  archiveRecruiterInquiry
);

router.patch(
  "/admin/messages/:id/notes",
  adminAuthMiddleware,
  updateRecruiterInquiryNotes
);

router.delete(
  "/admin/messages/:id",
  adminAuthMiddleware,
  deleteRecruiterInquiry
);

export default router;