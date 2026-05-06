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
    // to: process.env.EMAIL_RECEIVER.split(",").map((e) => e.trim()),
    // to: JSON.parse(process.env.EMAIL_RECEIVER),
    subject: "📩 Para Ella - For Her | New Inquiry",
    html: `
    <h2>New Inquiry - Para Ella For Her</h2>

  ${
    formData.firstName || formData.lastName
      ? `
    <p><strong>Name:</strong> ${formData.firstName ?? ""} ${formData.lastName ?? ""}</p>
  `
      : ""
  }

  ${
    formData.email
      ? `
    <p><strong>Email:</strong> ${formData.email}</p>
  `
      : ""
  }

  ${
    formData.phone
      ? `
    <p><strong>Phone:</strong> ${formData.phone}</p>
  `
      : ""
  }

  ${
    formData.service
      ? `
    <p><strong>Service:</strong> ${formData.service}</p>
  `
      : ""
  }

  ${
    formData.specialization
      ? `
    <p><strong>Specialization:</strong> ${formData.specialization}</p>
  `
      : ""
  }

  ${
    formData.hospitalName
      ? `
    <p><strong>Hospital:</strong> ${formData.hospitalName}</p>
  `
      : ""
  }

  ${
    formData.preferredCourse
      ? `
    <p><strong>Preferred Course:</strong> ${formData.preferredCourse}</p>
  `
      : ""
  }

  ${
    formData.message
      ? `
    <p><strong>Message:</strong> ${formData.message}</p>
  `
      : ""
  }

  ${
    formData.pageUrl
      ? `
    <p><strong>Page URL:</strong> ${formData.pageUrl}</p>
  `
      : ""
  }
`,

    // html: `
    //   <h2>New Form Submission</h2>
    //   <p><strong>Name:</strong> ${formData.firstName} ${formData.lastName}</p>
    //   <p><strong>Email:</strong> ${formData.email}</p>
    //   <p><strong>Phone:</strong> ${formData.phone}</p>
    //   <p><strong>Specialization:</strong> ${
    //     formData.specialization || "N/A"
    //   }</p>
    //   <p><strong>Hospital:</strong> ${formData.hospitalName || "N/A"}</p>
    //   <p><strong>Preferred Course:</strong> ${
    //     formData.preferredCourse || "N/A"
    //   }</p>
    //   <p><strong>Message:</strong></p>
    //   <p>${formData.message}</p>
    //   <p><strong>Page URL:</strong></p>
    //   <p>${formData.pageUrl}</p>
    // `,
  };

  await transporter.sendMail(mailOptions);
};
