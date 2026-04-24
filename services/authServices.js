import crypto from "crypto";

const generateRandomToken = async () => {
  const token = crypto.randomBytes(8).toString("hex");
  return token;
};

export default generateRandomToken;
