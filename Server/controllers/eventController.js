const Event = require("../models/Event");

// CREATE EVENT
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      venue,
      date,
      schedule,
      ticketPrice,
      imageUrl,
      videoUrl,
    } = req.body;

    const event = await Event.create({
      title,
      description,
      venue,
      date,
      schedule,
      ticketPrice,
      imageUrl: req.body.imageUrl || "",
      videoUrl: req.body.videoUrl || "",
    });

    res.status(201).json({
      message: "Event created successfully",
      event,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL EVENTS
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find()
      .populate("venue", "name city address")
      .sort({ date: 1 });

    res.status(200).json({
      count: events.length,
      events,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { createEvent, getAllEvents };