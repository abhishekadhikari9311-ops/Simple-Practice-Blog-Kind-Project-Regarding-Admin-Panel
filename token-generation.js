import jwt from "jsonwebtoken";

export const generateToken = ({ userName, email, phoneNumber, role, _id }) => {
  try {
    const token = jwt.sign(
      {
        userName,
        email,
        phoneNumber,
        role,
        _id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    console.log("Generated token:", token);
    return token;
  } catch (error) {
    console.error("Error generating token:", error);
    throw new Error("Token generation failed");
  }
};
