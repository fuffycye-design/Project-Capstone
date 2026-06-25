const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/adminMiddleware");

const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

router.get("/", getCategories);

router.post(
  "/",
  authenticateToken,
  authorizeAdmin,
  createCategory
);

router.put(
  "/:id",
  authenticateToken,
  authorizeAdmin,
  updateCategory
);

router.delete(
  "/:id",
  authenticateToken,
  authorizeAdmin,
  deleteCategory
);

module.exports = router;