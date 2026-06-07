import Analytics from "../models/Analytics.js";
import RecruiterInquiry from "../models/recruiterInquiryModel.js";

const getAnalyticsDoc =
  async () => {
    let analytics =
      await Analytics.findOne();

    if (!analytics) {
      analytics =
        await Analytics.create({});
    }

    return analytics;
  };

export const getDashboardAnalytics =
  async (req, res) => {
    try {
      const analytics =
        await getAnalyticsDoc();

      const inquiries =
        await RecruiterInquiry.find();

      const totalMessages =
        inquiries.length;

      const readMessages =
        inquiries.filter(
          (i) => i.isRead
        ).length;

      const unreadMessages =
        inquiries.filter(
          (i) => !i.isRead
        ).length;

      const archivedMessages =
        inquiries.filter(
          (i) => i.isArchived
        ).length;
      const immediateCount =
        inquiries.filter(
          (i) => i.urgency === "Immediate"
        ).length;

      const highCount =
        inquiries.filter(
          (i) => i.urgency === "High"
        ).length;

      const mediumCount =
        inquiries.filter(
          (i) => i.urgency === "Medium"
        ).length;

      const lowCount =
        inquiries.filter(
          (i) => i.urgency === "Low"
        ).length;
      res.status(200).json({
        success: true,

        analytics,

        crm: {
          totalMessages,
          readMessages,
          unreadMessages,
          archivedMessages,

          immediateCount,
          highCount,
          mediumCount,
          lowCount,
        },
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to load analytics",
      });
    }
  };

export const trackPortfolioView =
  async (req, res) => {
    const analytics =
      await getAnalyticsDoc();

    analytics.portfolioViews += 1;

    await analytics.save();

    res.json({
      success: true,
    });
  };

export const trackRecruiterVisit =
  async (req, res) => {
    const analytics =
      await getAnalyticsDoc();

    analytics.recruiterVisits += 1;

    await analytics.save();

    res.json({
      success: true,
    });
  };

export const trackResumeDownload =
  async (req, res) => {
    const analytics =
      await getAnalyticsDoc();

    analytics.resumeDownloads += 1;

    await analytics.save();

    res.json({
      success: true,
    });
  };