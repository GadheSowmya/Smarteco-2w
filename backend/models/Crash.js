const mongoose = require("mongoose");

const CrashSchema = new mongoose.Schema({
  impactForce: Number,
  location: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Crash", CrashSchema);