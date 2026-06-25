const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/adminMiddleware");

const {
  getReports,
  getReportById,
  createReport,
  updateReport,
  deleteReport,
} = require("../controllers/reportController");

router.get("/", getReports);
router.get("/:id", getReportById);
router.post("/", createReport);

router.put(
  "/:id",
  authenticateToken,
  authorizeAdmin,
  updateReport
);

router.delete(
  "/:id",
  authenticateToken,
  authorizeAdmin,
  deleteReport
);

module.exports = router;