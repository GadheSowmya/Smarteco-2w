require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const rideRoutes = require("./routes/rideRoutes");
const costRoutes = require("./routes/costRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.use("/api/rides", rideRoutes);
app.use("/api/cost", costRoutes);

app.listen(5000,()=>console.log("Server Running"));