import Resume from "../models/Resume.js";

export const saveResumeLink = async (
  req,
  res
) => {
  try {
    const { resumeUrl } = req.body;

    if (!resumeUrl) {
      return res.status(400).json({
        success: false,
        message:
          "Resume URL is required",
      });
    }

    const existingResume =
      await Resume.findOne();

    let resume;

    if (existingResume) {
      existingResume.resumeUrl =
        resumeUrl;

      resume =
        await existingResume.save();
    } else {
      resume =
        await Resume.create({
          title: "Latest Resume",
          resumeUrl,
        });
    }

    res.status(200).json({
      success: true,
      message:
        "Resume link saved successfully",
      resume,
    });
  } catch (error) {
    console.error(
      "Save resume error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to save resume link",
    });
  }
};

export const getResume = async (
  req,
  res
) => {
  try {
    const resume =
      await Resume.findOne();

    res.status(200).json({
      success: true,
      resume,
    });
  } catch (error) {
    console.error(
      "Fetch resume error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to fetch resume",
    });
  }
};