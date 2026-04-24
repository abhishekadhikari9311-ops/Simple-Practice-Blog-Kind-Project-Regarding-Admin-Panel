import User from "../models/user-model.js";
import bcrypt from "bcrypt";
import generateRandomToken from "../services/authServices.js";
import sendEmail from "../utils/sendEmail.js";
import { generateToken } from "../token-generation.js";

const postRegister = async (req, res) => {
  try {
    const { userName, email, password, phoneNumber } = req.body;
    console.log("Received registration data:", req.body);

    // Validate input
    if (!userName || !email || !password || !phoneNumber) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // const isApproved = true;

    // existingUser.isApproved = isApproved;
    // await existingUser.save();

    // Hash password (you should use a library like bcrypt in production)
    const hashedPassword = await bcrypt.hash(password, 10);

    // email verification token generation logic

    const emailVerificationToken = await generateRandomToken(); // Implement this function to generate a random token for email verification
    console.log("Generated email verification token:", emailVerificationToken);

    // email verification token expiration logic

    const emailVerificationTokenExpires = Date.now() + 3600000; // Token expires in 1 hour
    console.log(
      "Email verification token expiration time:",
      emailVerificationTokenExpires,
    );

    // Create new user

    const newUser = await User.create({
      userName,
      email,
      password: hashedPassword,
      phoneNumber,
    });

    console.log("New user created:", newUser);

    newUser.emailVerificationToken = emailVerificationToken;
    newUser.emailVerificationTokenExpires = emailVerificationTokenExpires;
    await newUser.save(); // Save the user document to update the email verification token and its expiration time

    const verificationLink = `http://localhost:3000/api/user/verify-email/${emailVerificationToken}`;
    console.log("Verification link:", verificationLink);

    const html = `
      <h2>Email Verification</h2>
      <p>Click the link below to verify your email.</p>
      <a href="${verificationLink}">Verify Email</a>
      <p>This link will expire in 1 hour.</p>
    `;

    await sendEmail(email, "Email Verification", html); //
    console.log("Verification email sent successfully to:", email);

    res
      .status(201)
      .json({ message: "User created successfully", user: newUser });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
    console.error(error);
  }
};

const postLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Received login data:", req.body);

    // Validate input
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // Check if user exists

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    console.log("User matched password successfully:", user);

    // Generate token (you should implement token generation here, e.g., using JWT)
    const token = generateToken(user);

    const isAdmin = user.role === "admin" ? true : false;

    if (!isAdmin) {
      //     // email verification token generation logic

      const emailVerificationToken = await generateRandomToken(); // Implement this function to generate a random token for email verification
      console.log(
        "Generated email verification token:",
        emailVerificationToken,
      );

      //     // email verification token expiration logic

      const emailVerificationTokenExpires = Date.now() + 3600000; // Token expires in 1 hour
      console.log(
        "Email verification token expiration time:",
        emailVerificationTokenExpires,
      );

      user.emailVerificationToken = emailVerificationToken;
      user.emailVerificationTokenExpires = emailVerificationTokenExpires;

      // await user.save(); // Save the user document to update the email verification token and its expiration time

      const verificationLink = `http://localhost:3000/api/user/verify-email/${emailVerificationToken}`;
      console.log("Verification link:", verificationLink);

      const html = `
      <h2>Email Verification</h2>
      <p>Click the link below to verify your email.</p>
      <a href="${verificationLink}">Verify Email</a>
<p>OR YOU MAY COPY AND PASTE THE FOLLOWING TOKEN INTO YOUR BROWSER:</p>
      <p>${emailVerificationToken}</p>
      <p>This link will expire in 1 hour.</p>
    `;

      sendEmail(email, "Email Verification", html); // Implement this function to send the verification email

      console.log("Verification email sent successfully to:", email);
    }

    await user.save(); // Save the user document to update the email verification token and its expiration time

    console.log(
      "Login successful, sending response with token and user data:",
      {
        user,
        token,
      },
    );

    res.status(200).json({
      message: "Login successful",
      user,
      token,
      id: user._id,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
    console.error(error);
  }
};

const changePassword = async (req, res) => {
  try {
    console.log("received change password request:", req.user);
    const { oldPassword, newPassword, confirmNewPassword } = req.body;
    const userId = req.user._id;

    // Validate input
    if (!oldPassword || !newPassword || !confirmNewPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (newPassword !== confirmNewPassword) {
      return res.status(400).json({ message: "New passwords do not match" });
    }

    // Find user by ID
    const user = await User.findOne({ _id: userId });
    console.log("User found for password change:", user);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Compare old password
    const isOldPasswordValid = await bcrypt.compare(oldPassword, user.password);
    if (!isOldPasswordValid) {
      return res.status(400).json({ message: "Invalid old password" });
    }

    // Hash new password
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    // Update user's password
    user.password = hashedNewPassword;
    await user.save();

    res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
    console.error(error);
  }
};

const resendVerificationEmail = async (req, res) => {
  try {
    console.log("received resend verification email request:", req.user);
    const user = await User.findById(req.user._id);

    console.log("received resend verification email request:", user);

    if (user.isEmailVerified) {
      return res.status(400).json({ message: "Email already verified" });
    }

    const emailVerificationToken = await generateRandomToken();

    console.log(
      "Generated email verification token for resend:",
      emailVerificationToken,
    );

    const emailVerificationTokenExpires = Date.now() + 3600000;

    user.emailVerificationToken = emailVerificationToken;
    user.emailVerificationTokenExpires = emailVerificationTokenExpires;

    await user.save();

    const verificationLink = `http://localhost:5173/verify-email/${emailVerificationToken}`;

    const html = `
      <h2>Email Verification</h2>
      <p>Click the link below to verify your email.</p>
      <a href="${verificationLink}">Verify Email</a>
      <p>This link expires in 1 hour</p>
      <p>OR YOU MAY COPY AND PASTE THE FOLLOWING TOKEN INTO YOUR BROWSER:</p>
      <p>${emailVerificationToken}</p>
      <p>This link will expire in 1 hour.</p>
    `;

    await sendEmail(user.email, "Email Verification", html);

    res.status(200).json({
      message: "Verification email resent successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const verifyEmail = async (req, res) => {
  try {
    const token = req.params.token_email_verify;
    console.log("received email verification request with token:", token);

    if (!token) {
      return res.status(400).json({ message: "Verification token not found" });
    }

    // Find user by email verification token and check if it's still valid
    const user = await User.findOne({
      emailVerificationToken: token,
      emailVerificationTokenExpires: { $gt: Date.now() }, // Check if token is not expired
    });
    console.log("User found for email verification:", user);

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    // Mark email as verified and clear the verification token and its expiration time
    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationTokenExpires = undefined;
    await user.save();
    res.status(200).json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
    console.error(error);
  }
};

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res
        .status(400)
        .json({ message: "User with this email does not exist" });
    }

    const resetToken = await generateRandomToken();
    console.log("Generated password reset token:", resetToken);

    const resetTokenExpires = Date.now() + 3600000; // Token expires in 1 hour

    user.passwordResetToken = resetToken;
    user.passwordResetTokenExpires = resetTokenExpires;

    await user.save();

    const resetLink = `http://localhost:5173/reset-password/${resetToken}`;

    const html = `
      <h2>Password Reset</h2>
      <p>Click the link below to reset your password.</p>
      <a href="${resetLink}">Reset Password</a>
      <p>This link will expire in 1 hour.</p>
    `;

    await sendEmail(email, "Password Reset", html);

    res.status(200).json({
      message: "Password reset email sent successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
    console.error(error);
  }
};

const updatePassword = async (req, res) => {
  try {
    const { token_email_verify } = req.params;
    const { newPassword, confirmNewPassword } = req.body;

    if (!newPassword || !confirmNewPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (newPassword !== confirmNewPassword) {
      return res.status(400).json({ message: "New passwords do not match" });
    }

    const user = await User.findOne({
      passwordResetToken: token_email_verify,
      passwordResetTokenExpires: { $gt: Date.now() }, // Check if token is not expired
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedNewPassword;
    user.passwordResetToken = undefined;
    user.passwordResetTokenExpires = undefined;

    await user.save();

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
    console.error(error);
  }
};

// const postLogout = async (req, res) => {
//   try {
//     // Implementation for logout functionality
//     const userId = req.user._id;

//     const user = await User.findById(userId);

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Invalidate the token (you can implement token blacklisting or simply rely on token expiration)

//     console.log("User successfully found for logout:", user);
//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//     console.error(error);
//   }
// };

export default {
  postRegister,
  postLogin,
  changePassword,
  verifyEmail,
  resendVerificationEmail,
  forgotPassword,
  updatePassword,
};
