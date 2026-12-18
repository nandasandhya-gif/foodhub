
const express = require("express");
const router = express.Router();

const Food = require("../models/Food");

// GET all available food items
router.get("/", async (req, res) => {
  try {
    const foods = await Food.find({ available: true });

    res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch food items",
      error: error.message
    });
  }
});

// GET food by ID
router.get("/:id", async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food item not found"
      });
    }

    res.status(200).json({
      success: true,
      food
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch food item",
      error: error.message
    });
  }
});

// ADD new food item
router.post("/", async (req, res) => {
  try {
    const newFood = await Food.create(req.body);

    res.status(201).json({
      success: true,
      message: "Food item added successfully",
      food: newFood
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to add food item",
      error: error.message
    });
  }
});

module.exports = router;
