const express = require("express");
const Ride = require("../models/Ride");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("Incoming Data:", req.body); // 👈 debug

    const ride = new Ride(req.body);
    await ride.save();

    res.json({ message: "Ride stored" });

  } catch (err) {
    console.log("BACKEND ERROR:", err); // 👈 see real error
    res.status(500).json({ error: "Failed to store ride" });
  }
});
router.get("/", async (req, res) => {
  try {
    const rides = await Ride.find();
    res.json(rides);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch rides" });
  }
});
router.get("/eco-score", async (req, res) => {

  const rides = await Ride.find();

  if (rides.length === 0)
    return res.json({ ecoScore: 100 });

  const avgThrottle =
    rides.reduce((s, r) => s + r.throttle, 0) / rides.length;

  const ecoScore = Math.max(0, 100 - avgThrottle * 0.5);

  res.json({ ecoScore });
});

module.exports = router;