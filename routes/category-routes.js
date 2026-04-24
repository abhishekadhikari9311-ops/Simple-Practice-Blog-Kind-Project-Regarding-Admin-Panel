import express from "express";

import categoryController from "../controllers/categoryController.js";

const router = express.Router();

router.route("/add-category").post(categoryController.createCategory);

router.route("/").get(categoryController.getAllCategories);

router.route("/edit-category/:id").patch(categoryController.editCategory);

router.route("/delete-category/:id").delete(categoryController.deleteCategory);

export default router;
