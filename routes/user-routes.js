import express from "express";
import authController from "../controllers/authController.js";
import authMiddleware from "../middlewares/token-verify.js";
import userController from "../controllers/getUser.js";

const router = express.Router();

router.route("/register").post(authController.postRegister);

router.route("/login").post(authController.postLogin);

// router
//   .route("/logout")
//   .delete(authMiddleware.tokenVerify, authController.postLogout);

router
  .route("/getuser")
  .get(authMiddleware.tokenVerify, userController.getUser);

router
  .route("/getuser/change-password")
  .patch(authMiddleware.tokenVerify, authController.changePassword);

router
  .route("/verify-email/:token_email_verify")
  .get(authController.verifyEmail);

router
  .route("/resend-verification-email")
  .get(authMiddleware.tokenVerify, authController.resendVerificationEmail);

router.route("/forgot-password").post(authController.forgotPassword);
router
  .route("/reset-password/:token_email_verify")
  .post(authController.updatePassword);

export default router;
