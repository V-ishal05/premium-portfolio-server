import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import adminAuthRoutes from "./routes/adminAuthRoutes.js";
import recruiterRoutes from "./routes/recruiterRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import certificationRoutes from "./routes/certificationRoutes.js";
import educationRoutes from "./routes/educationRoutes.js";
import experienceRoutes from "./routes/experienceRoutes.js";
import leadershipRoutes from "./routes/leadershipRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import heroRoutes from "./routes/heroRoutes.js";
import aboutRoutes from "./routes/aboutRoutes.js";
import skillsRoutes from "./routes/skillsRoutes.js";
import socialLinksRoutes from "./routes/socialLinksRoutes.js";
import adminSettingsRoutes
from "./routes/adminSettingsRoutes.js";
import analyticsRoutes
from "./routes/analyticsRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static uploads
app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);

// Existing routes
app.use("/api/ai", aiRoutes);
app.use("/api/v1", recruiterRoutes);
app.use("/api/admin", adminAuthRoutes);
app.use("/api", projectRoutes);

// Certification routes
app.use("/api/certifications", certificationRoutes);

// Education routes
app.use("/api/education", educationRoutes);
app.use("/api", experienceRoutes);
app.use("/api/leadership", leadershipRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/hero", heroRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/skills", skillsRoutes);
app.use(
  "/api/social-links",
  socialLinksRoutes
);
app.use(
  "/api/admin/settings",
  adminSettingsRoutes
);
app.get("/", (req, res) => {
  res.send("Portfolio API Running...");
});
app.use(
  "/api/analytics",
  analyticsRoutes
);

export default app;