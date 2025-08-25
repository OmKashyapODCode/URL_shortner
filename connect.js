const mongoose = require("mongoose");

async function connectDB(url) {
   try {
      await mongoose.connect(url);
      console.log(" MongoDB connected");
   } catch (err) {
      console.error(" MongoDB connection error:", err);
   }
}

module.exports = { connectDB };
