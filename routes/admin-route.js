import express from "express";
import adminController from "../controllers/adminController.js";
import adminMiddleware from "../middlewares/admin-middleware.js";
import authMiddleware from "../middlewares/token-verify.js";
import updateEmailSetting from "../miscellaneous/updateEmailSetting.js";
import saveEmailSetting from "../miscellaneous/saveEmaiSetting.js";
import sendEmailController from "../controllers/sendEmailController.js";

const router = express.Router();

router
  .route("/users")
  .get(
    authMiddleware.tokenVerify,
    adminMiddleware,
    adminController.getAllUsers,
  );

router
  .route("/edit-user/:id")
  .patch(authMiddleware.tokenVerify, adminMiddleware, adminController.editUser);

router
  .route("/delete-user/:id")
  .delete(
    authMiddleware.tokenVerify,
    adminMiddleware,
    adminController.deleteUser,
  );

router
  .route("/toggle-approval/:id")
  .patch(
    authMiddleware.tokenVerify,
    adminMiddleware,
    adminController.toggleApproval,
  );

router.post(
  "/send-email",
  authMiddleware.tokenVerify,
  adminMiddleware,
  sendEmailController,
);

router.patch(
  "/email-setting",
  authMiddleware.tokenVerify,
  adminMiddleware,
  updateEmailSetting,
);

router.post(
  "/add-email-setting",
  authMiddleware.tokenVerify,
  adminMiddleware,
  saveEmailSetting,
);

export default router;
