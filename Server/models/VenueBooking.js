const mongoose = require("mongoose");

const venueBookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    venue: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Venue",
      required: true,
    },
    bookingDate: {
      type: Date,
      required: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    attendees: {
      type: Number,
      required: true,
      min: 1,
    },
    purpose: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },
    bookingStatus: {
      type: String,
      enum: ["confirmed", "cancelled"],
      default: "confirmed",
      required: true,
    },
    timeSlotKeys: {
      type: [Number],
      required: true,
      select: false,
    },
  },
  {
    timestamps: true,
  },
);

venueBookingSchema.index(
  { venue: 1, bookingDate: 1, timeSlotKeys: 1 },
  {
    unique: true,
    partialFilterExpression: { bookingStatus: "confirmed" },
    name: "unique_confirmed_venue_booking_time",
  },
);

module.exports = mongoose.model("VenueBooking", venueBookingSchema);
