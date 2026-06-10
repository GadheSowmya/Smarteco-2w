const mongoose = require("mongoose");

const RideSchema = new mongoose.Schema({
  speed: Number,
  rpm: Number,
  throttle: Number,
  fuelRate: Number,
  engineTemp: Number,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Ride", RideSchema);