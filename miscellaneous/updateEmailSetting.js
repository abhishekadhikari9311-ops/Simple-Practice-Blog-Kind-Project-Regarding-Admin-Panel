import EmailSetting from "../models/setting-model.js";

const updateEmailSetting = async (req, res) => {
  try {
    const { host, port, secure, user, pass } = req.body;

    const updateEmailSetting = await EmailSetting.findOneAndUpdate(
      {},
      { host, port, secure, user, pass },
      { new: true, upsert: true }, // Create a new document if none exists
    );

    if (!updateEmailSetting) {
      return res.status(404).json({ message: "Email setting not found" });
    }

    console.log("Email setting updated in database:", updateEmailSetting);

    res
      .status(200)
      .json({
        message: "Email setting updated successfully",
        updateEmailSetting,
      });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating email setting", error: error.message });
  }
};

export default updateEmailSetting;
