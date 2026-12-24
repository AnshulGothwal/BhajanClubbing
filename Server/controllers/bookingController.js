const Event = require("../models/Event");
const Venue = require("../models/Venue");
const Booking = require("../models/Booking");

const createBooking = async (req, res) => {
  let seatsReserved = false;

  try {
    const { eventId, quantity } = req.body;

    // 1. Validate quantity
    if (!Number.isInteger(quantity) || quantity <= 0) {
      return res.status(400).json({
        message: "Please enter a valid ticket quantity",
      });
    }

    // 2. Check event exists
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    // 3. Check venue availability
    const venue = await Venue.findById(event.venue);

    if (!venue || !venue.isAvailable) {
      return res.status(400).json({
        message: "Venue is not available",
      });
    }

    // 4. Reserve seats only if enough seats are available
    const updatedEvent = await Event.findOneAndUpdate(
      {
        _id: eventId,
        $expr: {
          $lte: [
            { $add: ["$bookedSeats", quantity] },
            "$totalSeats",
          ],
        },
      },
      {
        $inc: { bookedSeats: quantity },
      },
      { new: true }
    );

    if (!updatedEvent) {
      return res.status(400).json({
        message: "Not enough tickets available",
      });
    }

    seatsReserved = true;

    // 5. Calculate amount on backend
    const totalAmount = event.ticketPrice * quantity;

    // 6. Create booking
    const booking = await Booking.create({
      user: req.user.id,
      event: eventId,
      venue: event.venue,
      quantity,
      totalAmount,
      bookingStatus: "confirmed",
      paymentStatus: "pending",
      bookingId: `BK-${Date.now()}`,
    });

    res.status(201).json({
      message: "Demo booking created successfully",
      note: "No real payment has been processed.",
      booking,
    });

  } catch (error) {
    // If booking creation fails, release reserved seats
    if (seatsReserved) {
      await Event.findByIdAndUpdate(
        req.body.eventId,
        { $inc: { bookedSeats: -req.body.quantity } }
      );
    }

    res.status(500).json({
      message: "Booking failed",
      error: error.message,
    });
  }
};

  const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user.id,
    })
      .populate("event", "title date schedule ticketPrice")
      .populate("venue", "name city address")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: bookings.length,
      bookings,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};

module.exports = { createBooking, getMyBookings };