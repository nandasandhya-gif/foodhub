
const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ""
    },
    price: {
      type: Number,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    foodType: {
      type: String,
      enum: ["Veg", "Non-Veg"],
      required: true
    },
    emoji: {
      type: String,
      default: "🍽️"
    },
    rating: {
      type: Number,
      default: 4.5
    },
    image: {
      type: String,
      default: ""
    },
    available: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Food", foodSchema);
