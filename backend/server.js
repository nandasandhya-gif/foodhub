
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

require("dotenv").config();
console.log("JWT SECRET LOADED:", !!process.env.JWT_SECRET);

// Import routes
const foodRoutes = require("./routes/foodRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Food API
app.use("/api/foods", foodRoutes);

// Order API
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("FoodHub Backend Server is Running!");
});

// Test API
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "FoodHub API is working!"
  });
});

// MongoDB connection
async function connectDB() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in .env");
    }

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000
    });

    console.log("MongoDB Connected Successfully!");
    console.log("Database:", mongoose.connection.name);

  } catch (error) {
    console.error("MongoDB Connection Failed!");
    console.error(error.message);
  }
}

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`FoodHub server running on port ${PORT}`);
  connectDB();
});
