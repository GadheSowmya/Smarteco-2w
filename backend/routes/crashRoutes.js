const express = require("express");
const Crash = require("../models/Crash");

const router = express.Router();

router.post("/", async (req, res) => {
  const crash = new Crash(req.body);
  await crash.save();
  res.json({ message: "Crash recorded" });
});

router.get("/", async (req, res) => {
  const crashes = await Crash.find();
  res.json(crashes);
});

module.exports = router;