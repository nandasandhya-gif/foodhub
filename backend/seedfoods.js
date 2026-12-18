
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const mongoose = require("mongoose");
const Food = require("./models/Food");

const foods = [
  // Biryani
  { name: "Chicken Biryani", category: "Biryani", foodType: "Non-Veg", price: 220, emoji: "🍛", rating: 4.8 },
  { name: "Mutton Biryani", category: "Biryani", foodType: "Non-Veg", price: 300, emoji: "🍛", rating: 4.9 },
  { name: "Veg Biryani", category: "Biryani", foodType: "Veg", price: 180, emoji: "🍚", rating: 4.5 },
  { name: "Paneer Biryani", category: "Biryani", foodType: "Veg", price: 210, emoji: "🍛", rating: 4.7 },
  { name: "Egg Biryani", category: "Biryani", foodType: "Non-Veg", price: 190, emoji: "🍳", rating: 4.6 },
  { name: "Prawns Biryani", category: "Biryani", foodType: "Non-Veg", price: 320, emoji: "🍤", rating: 4.8 },

  // Starters
  { name: "Chicken 65", category: "Starters", foodType: "Non-Veg", price: 220, emoji: "🍗", rating: 4.7 },
  { name: "Chicken Lollipop", category: "Starters", foodType: "Non-Veg", price: 250, emoji: "🍗", rating: 4.8 },
  { name: "Paneer Tikka", category: "Starters", foodType: "Veg", price: 190, emoji: "🧀", rating: 4.6 },
  { name: "Gobi Manchurian", category: "Starters", foodType: "Veg", price: 150, emoji: "🥦", rating: 4.5 },

  // Main Course
  { name: "Butter Chicken", category: "Main Course", foodType: "Non-Veg", price: 280, emoji: "🍗", rating: 4.8 },
  { name: "Paneer Butter Masala", category: "Main Course", foodType: "Veg", price: 220, emoji: "🍲", rating: 4.7 },
  { name: "Dal Tadka", category: "Main Course", foodType: "Veg", price: 160, emoji: "🍲", rating: 4.5 },

  // Fast Food
  { name: "Cheese Pizza", category: "Fast Food", foodType: "Veg", price: 250, emoji: "🍕", rating: 4.7 },
  { name: "Chicken Burger", category: "Fast Food", foodType: "Non-Veg", price: 180, emoji: "🍔", rating: 4.6 },
  { name: "Veg Burger", category: "Fast Food", foodType: "Veg", price: 120, emoji: "🍔", rating: 4.5 },
  { name: "French Fries", category: "Fast Food", foodType: "Veg", price: 90, emoji: "🍟", rating: 4.4 },
  { name: "Veg Sandwich", category: "Fast Food", foodType: "Veg", price: 110, emoji: "🥪", rating: 4.5 },

  // South Indian
  { name: "Masala Dosa", category: "South Indian", foodType: "Veg", price: 100, emoji: "🥞", rating: 4.6 },
  { name: "Idli Sambar", category: "South Indian", foodType: "Veg", price: 70, emoji: "🥘", rating: 4.5 },
  { name: "Medu Vada", category: "South Indian", foodType: "Veg", price: 80, emoji: "🍩", rating: 4.5 },

  // Desserts
  { name: "Gulab Jamun", category: "Desserts", foodType: "Veg", price: 80, emoji: "🍮", rating: 4.8 },
  { name: "Chocolate Cake", category: "Desserts", foodType: "Veg", price: 150, emoji: "🍰", rating: 4.9 },
  { name: "Vanilla Ice Cream", category: "Desserts", foodType: "Veg", price: 90, emoji: "🍨", rating: 4.6 },

  // Drinks
  { name: "Fresh Lime Soda", category: "Drinks", foodType: "Veg", price: 60, emoji: "🍋", rating: 4.5 },
  { name: "Cold Coffee", category: "Drinks", foodType: "Veg", price: 120, emoji: "🥤", rating: 4.7 },
  { name: "Mango Juice", category: "Drinks", foodType: "Veg", price: 80, emoji: "🥭", rating: 4.6 }
];

async function seedFoods() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in .env");
    }

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000
    });

    console.log("MongoDB Connected!");

    const operations = foods.map((food) => ({
      updateOne: {
        filter: { name: food.name },
        update: { $set: food },
        upsert: true
      }
    }));

    await Food.bulkWrite(operations);

    const count = await Food.countDocuments();

    console.log(`${foods.length} food items inserted/updated successfully!`);
    console.log("Total food items in database:", count);

  } catch (error) {
    console.error("Food seeding failed:", error.message);

  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
}

seedFoods();
