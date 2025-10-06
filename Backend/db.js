const mongoose = require('mongoose');

const mongoURI = 'mongodb://localhost:27017/mydatabase'; // Replace with your MongoDB URI

async function connectToMongo() {
  try {
    await mongoose.connect(mongoURI, {
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("❌ Connection error:", err);
  }
}

module.exports = connectToMongo;
