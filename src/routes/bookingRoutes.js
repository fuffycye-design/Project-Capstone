const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/adminMiddleware");

const {
  getBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
} = require("../controllers/bookingController");

router.get("/", getBookings);
router.get("/:id", getBookingById);
router.post("/", createBooking);

router.put(
  "/:id",
  authenticateToken,
  authorizeAdmin,
  updateBooking
);

router.delete(
  "/:id",
  authenticateToken,
  authorizeAdmin,
  deleteBooking
);

module.exports = router;