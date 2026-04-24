import mongoose from "mongoose";

const emailSettingSchema = new mongoose.Schema({
  host: {
    type: String,
    required: true,
  },
  port: {
    type: Number,
    required: true,
  },
  secure: {
    type: Boolean,
    default: false,
  },
  user: {
    type: String,
    required: true,
  },
  pass: {
    type: String,
    required: true,
  },
});

const EmailSetting = mongoose.model("EmailSetting", emailSettingSchema);

export default EmailSetting;
