const mongoose = require("mongoose");
const Venue = require("../models/Venue");
const VenueBooking = require("../models/VenueBooking");
const { validateVenueBookingInput } = require("../utils/venueBookingUtils");

const createVenueBooking = async (req, res) => {
  try {
    const requestBody = req.body || {};
    const { venueId } = requestBody;

    if (!mongoose.isValidObjectId(venueId)) {
      return res.status(400).json({ message: "Please provide a valid venue." });
    }

    const venue = await Venue.findById(venueId);
    if (!venue) {
      return res.status(404).json({ message: "Venue not found." });
    }

    if (!venue.isAvailable) {
      return res.status(400).json({ message: "This venue is not available for bookings." });
    }

    const validatedBooking = validateVenueBookingInput(
      requestBody,
      venue.capacity,
    );

    if (validatedBooking.error) {
      return res.status(400).json({ message: validatedBooking.error });
    }

    await VenueBooking.init();
    const venueBooking = await VenueBooking.create({
      user: req.user.id,
      venue: venue._id,
      ...validatedBooking,
      bookingStatus: "confirmed",
    });

    const bookingResponse = venueBooking.toObject();
    delete bookingResponse.timeSlotKeys;

    return res.status(201).json({
      message: "Venue booking confirmed.",
      venueBooking: bookingResponse,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "This venue is already booked for part of the selected time.",
      });
    }

    return res.status(500).json({
      message: "Unable to create venue booking.",
      error: error.message,
    });
  }
};

const getMyVenueBookings = async (req, res) => {
  try {
    const venueBookings = await VenueBooking.find({ user: req.user.id })
      .populate("venue", "name address city imageUrl capacity")
      .sort({ bookingDate: -1, startTime: 1 });

    return res.status(200).json({
      count: venueBookings.length,
      venueBookings,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch venue bookings.",
      error: error.message,
    });
  }
};

module.exports = { createVenueBooking, getMyVenueBookings };
