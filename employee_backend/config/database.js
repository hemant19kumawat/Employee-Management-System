const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.dataB);
    console.log("MongoDB is connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
