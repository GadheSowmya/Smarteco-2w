const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {

  const { vehiclePrice, fuelPerYear, maintenancePerYear } = req.body;

  const totalCost =
    Number(vehiclePrice) +
    (Number(fuelPerYear) * 5) +
    (Number(maintenancePerYear) * 5);

  res.json({ totalOwnershipCost: totalCost });
});

module.exports = router;