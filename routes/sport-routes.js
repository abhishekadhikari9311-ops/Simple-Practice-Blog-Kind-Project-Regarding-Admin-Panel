import express from "express";
import sportcontroller from "../controllers/sportController.js";
import upload from "../middlewares/upload.js";
import authMiddleware from "../middlewares/token-verify.js";

const router = express.Router();

router.route("/").get(authMiddleware.tokenVerify, sportcontroller.getAllSports);

router
  .route("/sport-add")
  .post(
    upload.single("image"),
    authMiddleware.tokenVerify,
    sportcontroller.addSport,
  );

router
  .route("/sport-edit/:id")
  .patch(
    upload.single("image"),
    authMiddleware.tokenVerify,
    sportcontroller.editSport,
  );

router
  .route("/sport-delete/:id")
  .delete(authMiddleware.tokenVerify, sportcontroller.deleteSport);

export default router;
