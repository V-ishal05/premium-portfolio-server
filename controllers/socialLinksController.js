import SocialLinks from "../models/SocialLinks.js";


// GET SOCIAL LINKS

export const getSocialLinks = async (req, res) => {
  try {
    let socialLinks = await SocialLinks.findOne();

    if (!socialLinks) {
      socialLinks = await SocialLinks.create({});
    }

    res.status(200).json({
      success: true,
      data: socialLinks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE SOCIAL LINKS

export const updateSocialLinks = async (req, res) => {
  try {
    let socialLinks = await SocialLinks.findOne();

    if (!socialLinks) {
      socialLinks = await SocialLinks.create({});
    }

    socialLinks = await SocialLinks.findByIdAndUpdate(
      socialLinks._id,
      req.body,
      {
        new: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Social links updated successfully",
      data: socialLinks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};