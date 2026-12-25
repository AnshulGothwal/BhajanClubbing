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

const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const quantity = Number(req.body.quantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ message: "Please enter a valid ticket quantity." });
    }

    const booking = await Booking.findOne({ _id: id, user: req.user.id });
    if (!booking) {
      return res.status(404).json({ message: "Booking not found." });
    }
    if (booking.bookingStatus !== "confirmed") {
      return res.status(400).json({ message: "Cancelled bookings cannot be changed." });
    }

    const event = await Event.findById(booking.event);
    if (!event) {
      return res.status(404).json({ message: "Event not found." });
    }

    const difference = quantity - booking.quantity;
    if (difference > 0) {
      const updatedEvent = await Event.findOneAndUpdate(
        {
          _id: event._id,
          $expr: { $lte: [{ $add: ["$bookedSeats", difference] }, "$totalSeats"] },
        },
        { $inc: { bookedSeats: difference } },
        { new: true },
      );
      if (!updatedEvent) {
        return res.status(400).json({ message: "Not enough tickets available." });
      }
    } else if (difference < 0) {
      await Event.findByIdAndUpdate(event._id, { $inc: { bookedSeats: difference } });
    }

    booking.quantity = quantity;
    booking.totalAmount = event.ticketPrice * quantity;
    await booking.save();

    await booking.populate([
      { path: "event", select: "title date schedule ticketPrice" },
      { path: "venue", select: "name city address" },
    ]);

    return res.status(200).json({
      message: "Booking updated successfully.",
      booking,
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to update booking.", error: error.message });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user.id,
      bookingStatus: "confirmed",
    });
    if (!booking) {
      return res.status(404).json({ message: "Active booking not found." });
    }

    await Event.findByIdAndUpdate(booking.event, { $inc: { bookedSeats: -booking.quantity } });
    booking.bookingStatus = "cancelled";
    if (booking.paymentStatus === "paid") booking.paymentStatus = "refunded";
    await booking.save();

    return res.status(200).json({
      message: "Booking cancelled successfully.",
      booking,
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to cancel booking.", error: error.message });
  }
};

module.exports = { createBooking, getMyBookings, updateBooking, cancelBooking };