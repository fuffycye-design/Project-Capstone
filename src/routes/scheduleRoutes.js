const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/adminMiddleware");

const {
  getSchedules,
  getScheduleById,
  createSchedule,
  updateSchedule,
  deleteSchedule,
} = require("../controllers/scheduleController");

router.get("/", getSchedules);
router.get("/:id", getScheduleById);
router.post("/", createSchedule);

router.put(
  "/:id",
  authenticateToken,
  authorizeAdmin,
  updateSchedule
);

router.delete(
  "/:id",
  authenticateToken,
  authorizeAdmin,
  deleteSchedule
);

module.exports = router;