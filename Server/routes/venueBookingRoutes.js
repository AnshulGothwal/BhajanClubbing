const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  createVenueBooking,
  getMyVenueBookings,
  updateVenueBooking,
  cancelVenueBooking,
} = require("../controllers/venueBookingController");

const router = express.Router();

router.post("/", authMiddleware, createVenueBooking);
router.get("/my-bookings", authMiddleware, getMyVenueBookings);
router.patch("/:id", authMiddleware, updateVenueBooking);
router.patch("/:id/cancel", authMiddleware, cancelVenueBooking);

module.exports = router;
