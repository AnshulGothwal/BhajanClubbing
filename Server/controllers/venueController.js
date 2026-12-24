const Venue = require("../models/Venue");

// CREATE VENUE
const createVenue = async (req, res) => {
  try {
    const { name, address, city, capacity, description, imageUrl } = req.body;

    const venue = await Venue.create({
      name,
      address,
      city,
      capacity,
      description,
      imageUrl,
    });

    res.status(201).json({
      message: "Venue created successfully",
      venue,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL VENUES
const getAllVenues = async (req, res) => {
  try {
    const venues = await Venue.find();

    res.status(200).json({
      count: venues.length,
      venues,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { createVenue, getAllVenues };