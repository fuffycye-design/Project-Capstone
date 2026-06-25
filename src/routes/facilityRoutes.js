const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");
const authorizeAdmin = require("../middleware/adminMiddleware");

const {
  getFacilities,
  getFacilityById,
  createFacility,
  updateFacility,
  deleteFacility,
} = require("../controllers/facilityController");

router.get("/", getFacilities);
router.get("/:id", getFacilityById);

router.post(
  "/",
  authenticateToken,
  authorizeAdmin,
  createFacility
);

router.put(
  "/:id",
  authenticateToken,
  authorizeAdmin,
  updateFacility
);

router.delete(
  "/:id",
  authenticateToken,
  authorizeAdmin,
  deleteFacility
);

module.exports = router;