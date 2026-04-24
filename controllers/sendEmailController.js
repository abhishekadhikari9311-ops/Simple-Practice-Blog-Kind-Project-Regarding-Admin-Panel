import sendEmail from "../utils/sendEmail.js";

const sendEmailController = async (req, res) => {
  try {
    const { email, subject, html } = req.body;

    await sendEmail(email, subject, html);

    res.status(200).json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Error in sendEmailController:", error);
    res.status(500).json({ success: false, message: "Failed to send email" });
  }
};

export default sendEmailController;
