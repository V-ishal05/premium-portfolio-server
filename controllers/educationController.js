import Education from "../models/Education.js";
import AcademicHighlight from "../models/AcademicHighlight.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

// =========================
// CREATE EDUCATION
// =========================
export const createEducation = async (
    req,
    res
) => {
    try {
        const {
            educationType,
            title,
            institutionName,
            affiliation,
            programOrStream,
            location,
            statusLabel,
            completionText,
            scoreType,
            scoreValue,
            year,
            displayOrder,
            documentPdf,
            isActive,
            isFeatured,
        } = req.body;

        if (!req.files?.logoImage) {
            return res.status(400).json({
                success: false,
                message:
                   "Education logo is required",
            });
        }

        if (isFeatured === "true") {
            await Education.updateMany(
                { isFeatured: true },
                {
                    isFeatured: false,
                    educationType: "standard",
                }
            );
        }
        const result =
            await cloudinary.uploader.upload(
                req.files.logoImage[0].path,
                {
                    folder:
                        "portfolio/education",
                }
            );

        fs.unlinkSync(
            req.files.logoImage[0].path
        );
        const education =
            await Education.create({
                educationType:
                    isFeatured === "true"
                        ? "featured"
                        : educationType ||
                        "standard",

                title,
                institutionName,
                affiliation,
                programOrStream,
                location,
                statusLabel,
                completionText,
                scoreType,
                scoreValue,
                year,
                displayOrder,
                logoImage:
                    result.secure_url,
                documentPdf,
                isActive: isActive !== "false",
                isFeatured:
                    isFeatured === "true",
            });

        res.status(201).json({
            success: true,
            education,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// =========================
// GET ADMIN EDUCATION
// =========================
export const getAdminEducation =
    async (req, res) => {
        try {
            const education =
                await Education.find().sort({
                    displayOrder: 1,
                    createdAt: -1,
                });

            res.status(200).json({
                success: true,
                education,
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    };


// =========================
// UPDATE EDUCATION
// =========================
export const updateEducation =
    async (req, res) => {
        try {
            const education =
                await Education.findById(
                    req.params.id
                );

            if (!education) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Education not found",
                });
            }

            const {
                educationType,
                title,
                institutionName,
                affiliation,
                programOrStream,
                location,
                statusLabel,
                completionText,
                scoreType,
                scoreValue,
                year,
                displayOrder,
                documentPdf,
                isActive,
                isFeatured,
            } = req.body;

            if (isFeatured === "true") {
                await Education.updateMany(
                    { isFeatured: true },
                    {
                        isFeatured: false,
                        educationType:
                            "standard",
                    }
                );
            }

            education.educationType =
                isFeatured === "true"
                    ? "featured"
                    : educationType ||
                    education.educationType;

            education.title =
                title || education.title;

            education.institutionName =
                institutionName ||
                education.institutionName;

            education.affiliation =
                affiliation ||
                education.affiliation;

            education.programOrStream =
                programOrStream ||
                education.programOrStream;

            education.location =
                location ||
                education.location;

            education.statusLabel =
                statusLabel ||
                education.statusLabel;

            education.completionText =
                completionText ||
                education.completionText;

            education.scoreType =
                scoreType ||
                education.scoreType;

            education.scoreValue =
                scoreValue ||
                education.scoreValue;

            education.year =
                year || education.year;

            education.displayOrder =
                displayOrder ??
                education.displayOrder;

            education.isActive =
                isActive !== undefined
                    ? isActive === "true"
                    : education.isActive;

            education.isFeatured =
                isFeatured !== undefined
                    ? isFeatured === "true"
                    : education.isFeatured;
            education.documentPdf =
                documentPdf ||
                education.documentPdf;
            if (req.files?.logoImage) {
                const result =
                    await cloudinary.uploader.upload(
                        req.files.logoImage[0].path,
                        {
                            folder:
                                "portfolio/education",
                        }
                    );

                education.logoImage =
                    result.secure_url;

                fs.unlinkSync(
                    req.files.logoImage[0].path
                );
            }

            await education.save();

            res.status(200).json({
                success: true,
                education,
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    };


// =========================
// DELETE EDUCATION
// =========================
export const deleteEducation =
    async (req, res) => {
        try {
            const education =
                await Education.findById(
                    req.params.id
                );

            if (!education) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Education not found",
                });
            }

            await education.deleteOne();

            res.status(200).json({
                success: true,
                message: "Deleted",
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    };


// =========================
// PUBLIC EDUCATION
// =========================
export const getPublicEducation =
    async (req, res) => {
        try {
            const education =
                await Education.find({
                    isActive: true,
                }).sort({
                    isFeatured: -1,
                    displayOrder: 1,
                });

            res.status(200).json({
                success: true,
                education,
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    };


// =========================
// HIGHLIGHTS CRUD
// =========================
export const getHighlights =
    async (req, res) => {
        try {
            const highlights =
                await AcademicHighlight.find({
                    isActive: true,
                }).sort({
                    displayOrder: 1,
                });

            res.status(200).json({
                success: true,
                highlights,
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    };

export const createHighlight =
    async (req, res) => {
        try {
            const highlight =
                await AcademicHighlight.create({
                    highlightText:
                        req.body.highlightText,
                    displayOrder:
                        req.body.displayOrder || 0,
                });

            res.status(201).json({
                success: true,
                highlight,
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    };
export const updateHighlight = async (req, res) => {
    try {
        const highlight =
            await AcademicHighlight.findById(
                req.params.id
            );

        if (!highlight) {
            return res.status(404).json({
                success: false,
                message: "Highlight not found",
            });
        }

        highlight.highlightText =
            req.body.highlightText ||
            highlight.highlightText;

        highlight.displayOrder =
            req.body.displayOrder ??
            highlight.displayOrder;

        highlight.isActive =
            req.body.isActive !== undefined
                ? req.body.isActive
                : highlight.isActive;

        await highlight.save();

        res.status(200).json({
            success: true,
            highlight,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
export const deleteHighlight =
    async (req, res) => {
        try {
            await AcademicHighlight.findByIdAndDelete(
                req.params.id
            );

            res.status(200).json({
                success: true,
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    };