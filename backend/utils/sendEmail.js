import nodemailer from "nodemailer";

export const sendAdminEmail = async (formData) => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"Website Form" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_RECEIVER,
    subject: "📩 New Form Submission",
    html: `
      <h2>New Form Submission</h2>
      <p><strong>Name:</strong> ${formData.firstName} ${formData.lastName}</p>
      <p><strong>Email:</strong> ${formData.email}</p>
      <p><strong>Phone:</strong> ${formData.phone}</p>
      <p><strong>Specialization:</strong> ${
        formData.specialization || "N/A"
      }</p>
      <p><strong>Hospital:</strong> ${formData.hospitalName || "N/A"}</p>
      <p><strong>Preferred Course:</strong> ${
        formData.preferredCourse || "N/A"
      }</p>
      <p><strong>Message:</strong></p>
      <p>${formData.message}</p>
      <p><strong>Page URL:</strong></p>
      <p>${formData.pageUrl}</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};
