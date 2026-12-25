const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createBooking,
  getMyBookings,
  updateBooking,
  cancelBooking,
} = require("../controllers/bookingController");

// Ticket booking API
router.post("/", authMiddleware, createBooking);
router.get("/my-bookings", authMiddleware, getMyBookings);
router.patch("/:id", authMiddleware, updateBooking);
router.patch("/:id/cancel", authMiddleware, cancelBooking);

module.exports = router;