import EmailSetting from "../models/setting-model.js";
import nodemailer from "nodemailer";

const createTransporter = async () => {
  try {
    const settings = await EmailSetting.findOne();

    if (!settings) {
      throw new Error("Email settings not found");
    }

    const transporter = nodemailer.createTransport({
      host: settings.host,
      port: Number(settings.port),
      secure: settings.secure, // true for 465, false for other ports
      auth: {
        user: settings.user,
        pass: settings.pass,
      },
    });

    return transporter;
  } catch (error) {
    console.error("Error creating transporter:", error);
    throw new Error("Failed to create transporter");
  }
};

export default createTransporter;
