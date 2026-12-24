const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  createVenueBooking,
  getMyVenueBookings,
} = require("../controllers/venueBookingController");

const router = express.Router();

router.post("/", authMiddleware, createVenueBooking);
router.get("/my-bookings", authMiddleware, getMyVenueBookings);

module.exports = router;
