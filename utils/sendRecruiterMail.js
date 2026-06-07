import nodemailer from "nodemailer";

const sendRecruiterMail = async (inquiryData) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: `New Recruiter Inquiry from ${inquiryData.company}`,
    html: `
      <h2>New Recruiter Inquiry Received</h2>
      <p><strong>Recruiter Name:</strong> ${inquiryData.fullName}</p>
      <p><strong>Company:</strong> ${inquiryData.company}</p>
      <p><strong>Email:</strong> ${inquiryData.corporateEmail}</p>
      <p><strong>Opportunity Type:</strong> ${inquiryData.opportunityType}</p>
      <p><strong>Job Role:</strong> ${inquiryData.jobRole}</p>
      <p><strong>Urgency:</strong> ${inquiryData.urgency}</p>
      <p><strong>Message:</strong></p>
      <p>${inquiryData.message}</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};

export default sendRecruiterMail;