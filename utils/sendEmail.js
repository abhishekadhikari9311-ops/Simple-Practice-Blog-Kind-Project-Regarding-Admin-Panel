import nodemailer from "nodemailer";

// export const sendEmail = async (email, subject, html) => {
//   try {
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: "abhishekadhikari982@gmail.com",
//         pass: `erek jtwu zxlg ckue`, // Use an app password for Gmail
//       },
//     });

//     const mailOptions = {
//       from: "abhishekadhikari982@gmail.com",
//       to: email,
//       subject: subject,
//       html: html,
//     };

//     await transporter.sendMail(mailOptions);
//     console.log("Email sent successfully");
//   } catch (error) {
//     console.error("Error sending email:", error);
//     throw new Error("Email sending failed");
//   }
// };

import createTransporter from "../miscellaneous/transporter.js";
import specialMsg from "../miscellaneous/specialMsg-User.js";

const sendEmail = async (email, subject, html) => {
  try {
    const transporter = await createTransporter();

    await transporter.verify();
    console.log("SMTP server ready");

    const specialMessage = await specialMsg();

    const mailOptions = {
      from: transporter.options.auth.user,
      to: email,
      subject: subject,
      html: html || specialMessage,
    };

    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error("Email sending failed");
  }
};
export default sendEmail;
