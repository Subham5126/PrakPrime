const mongoose = require("mongoose");

// Use environment variable (fallback to local DB)
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/LoginFormPractice";

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
  });

// Schema for Login
const logInSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});

// Model
const LogInCollection = mongoose.model("LogInCollection", logInSchema);

module.exports = LogInCollection;
