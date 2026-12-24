const Food = require("../models/Food");

// Add food item
const createFood = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;

    const food = await Food.create({
      name,
      description,
      price,
      category,
      imageUrl: req.file ? req.file.path : "",
    });

    res.status(201).json({
      message: "Food item added successfully",
      food,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to add food",
      error: error.message,
    });
  }
};

// Get all available food items
const getAllFoods = async (req, res) => {
  try {
    const foods = await Food.find({ isAvailable: true });

    res.status(200).json({
      count: foods.length,
      foods,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch food menu",
      error: error.message,
    });
  }
};

module.exports = { createFood, getAllFoods };