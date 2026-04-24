import EmailSetting from "../models/setting-model.js";

const saveEmailSetting = async (req, res) => {
  try {
    const { host, port, secure, user, pass } = req.body;

    const newEmailSetting = new EmailSetting({
      host,
      port,
      secure,
      user,
      pass,
    });
    const savedEmailSetting = await newEmailSetting.save();

    console.log("Email setting saved to database:", savedEmailSetting);
    res.status(201).json({
      message: "Email setting saved successfully",
      emailSetting: savedEmailSetting,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error saving email setting", error: error.message });
  }
};

export default saveEmailSetting;
