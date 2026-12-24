const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },
    imageUrl: {
        type: String,
        default: "",
      },
      videoUrl: {
        type: String,
        default: "",
      },

    venue: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Venue",
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    schedule: [
      {
        activity: {
          type: String,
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
      },
    ],

    ticketPrice: {
      type: Number,
      required: true,
    },

    totalSeats: {
      type: Number,
      default: 500,
    },

    bookedSeats: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Event", eventSchema);