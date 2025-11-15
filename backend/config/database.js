// backend/config/database.js

const mongoose = require("mongoose");

// MongoDB se connect karne ka function
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      "mongodb+srv://moeezch095_db_user:qwerty123@budgettracker.aa6unv7.mongodb.net/",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Error: ${error.message}`);
    process.exit(1);
  }
};

// 🔥 MOST IMPORTANT — FUNCTION EXPORT KARO!
module.exports = connectDB;
