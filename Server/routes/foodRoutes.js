const express = require("express");
const router = express.Router();

const {
  createFood,
  getAllFoods,
} = require("../controllers/foodController");

router.post("/", createFood);
router.get("/", getAllFoods);

module.exports = router;