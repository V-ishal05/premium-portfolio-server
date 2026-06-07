import RecruiterInquiry from "../models/recruiterInquiryModel.js";
import sendRecruiterMail from "../utils/sendRecruiterMail.js";

export const createRecruiterInquiry = async (req, res) => {
  try {
    let {
      fullName,
      company,
      corporateEmail,
      opportunityType,
      jobRole,
      urgency,
      message,
    } = req.body;

    fullName = fullName?.trim();
    company = company?.trim();
    corporateEmail = corporateEmail?.trim().toLowerCase();
    jobRole = jobRole?.trim();
    message = message?.trim();

    if (
      !fullName ||
      !company ||
      !corporateEmail ||
      !opportunityType ||
      !jobRole ||
      !urgency ||
      !message
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingInquiry = await RecruiterInquiry.findOne({
      corporateEmail,
      jobRole,
    });

    if (existingInquiry) {
      return res.status(409).json({
        success: false,
        message: "A similar recruiter inquiry already exists",
      });
    }

    const inquiry = await RecruiterInquiry.create({
      fullName,
      company,
      corporateEmail,
      opportunityType,
      jobRole,
      urgency,
      message,
    });

    await sendRecruiterMail(inquiry);

    return res.status(201).json({
      success: true,
      message: "Recruiter inquiry submitted successfully",
      data: inquiry,
    });
  } catch (error) {
    console.error(error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors)
          .map((err) => err.message)
          .join(", "),
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

/* =========================
   ADMIN FUNCTIONS
========================= */

export const getAllRecruiterInquiries = async (
  req,
  res
) => {
  try {
    const inquiries = await RecruiterInquiry.find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: inquiries.length,
      data: inquiries,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch recruiter inquiries",
    });
  }
};

export const getRecruiterInquiryById = async (
  req,
  res
) => {
  try {
    const inquiry = await RecruiterInquiry.findById(
      req.params.id
    );

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Recruiter inquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: inquiry,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch recruiter inquiry",
    });
  }
};

export const markRecruiterInquiryRead = async (
  req,
  res
) => {
  try {
    const inquiry =
      await RecruiterInquiry.findByIdAndUpdate(
        req.params.id,
        { isRead: true },
        { returnDocument: "after" }
      );

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Recruiter inquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Inquiry marked as read",
      data: inquiry,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to update inquiry",
    });
  }
};

export const archiveRecruiterInquiry = async (
  req,
  res
) => {
  try {
    const inquiry =
      await RecruiterInquiry.findByIdAndUpdate(
        req.params.id,
        { isArchived: true },
        { returnDocument: "after" }
      );

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Recruiter inquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Inquiry archived successfully",
      data: inquiry,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to archive inquiry",
    });
  }
};

export const updateRecruiterInquiryNotes = async (
  req,
  res
) => {
  try {
    const { adminNotes } = req.body;

    const inquiry =
      await RecruiterInquiry.findByIdAndUpdate(
        req.params.id,
        { adminNotes },
        { returnDocument: "after" }
      );

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Recruiter inquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Notes updated successfully",
      data: inquiry,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to update notes",
    });
  }
};

export const deleteRecruiterInquiry = async (
  req,
  res
) => {
  try {
    const inquiry =
      await RecruiterInquiry.findByIdAndDelete(
        req.params.id
      );

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Recruiter inquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Inquiry deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete inquiry",
    });
  }
};