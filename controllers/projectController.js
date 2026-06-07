import Project from "../models/Project.js";

export const createProject = async (req, res) => {
  try {
    const {
      name,
      category,
      projectType,
      featured,
      shortDescription,
      techStack,
      liveDemoLink,
      githubLink,
      modalTitle,
      challenge,
      architecture,
      impactMetrics,
    } = req.body;

    if (!["flagship", "architecture"].includes(projectType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project type",
      });
    }

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Category is required",
      });
    }

    if (projectType === "flagship" && !liveDemoLink) {
      return res.status(400).json({
        success: false,
        message: "Flagship project requires live demo link",
      });
    }

    if (featured) {
      await Project.updateMany(
        { featured: true },
        { featured: false }
      );
    }

    const project = await Project.create({
      name,
      category,
      projectType,
      featured,
      shortDescription,
      techStack,
      liveDemoLink:
        projectType === "flagship"
          ? liveDemoLink
          : "",
      githubLink: githubLink || "",
      modalTitle,
      challenge,
      architecture,
      impactMetrics,
    });

    res.status(201).json({
      success: true,
      project,
    });
  } catch (error) {
    console.error("Create Project Error:", error);

    res.status(500).json({
      success: false,
      message: "Project creation failed",
    });
  }
};

export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({
      featured: -1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      projects,
    });
  } catch (error) {
    console.error("Get Projects Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
    });
  }
};

export const updateProject = async (req, res) => {
  try {
    const {
      category,
      projectType,
      featured,
      liveDemoLink,
    } = req.body;

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Category is required",
      });
    }

    if (!["flagship", "architecture"].includes(projectType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project type",
      });
    }

    if (projectType === "flagship" && !liveDemoLink) {
      return res.status(400).json({
        success: false,
        message: "Flagship project requires live demo link",
      });
    }

    if (featured) {
      await Project.updateMany(
        {
          _id: { $ne: req.params.id },
          featured: true,
        },
        {
          featured: false,
        }
      );
    }

    const updatedProject =
      await Project.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.status(200).json({
      success: true,
      project: updatedProject,
    });
  } catch (error) {
    console.error("Update Project Error:", error);

    res.status(500).json({
      success: false,
      message: "Project update failed",
    });
  }
};

export const deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Project deleted",
    });
  } catch (error) {
    console.error("Delete Project Error:", error);

    res.status(500).json({
      success: false,
      message: "Project deletion failed",
    });
  }
};