require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const cameraRoutes = require("./routes/cameraRoutes");
const recordingRoutes = require("./routes/recordingRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/cameras",    cameraRoutes);
app.use("/api/recordings", recordingRoutes);

// Health check
app.get("/", (req, res) => res.json({ status: "GT Surveillance API running" }));

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`--------- Server running on port -------🚀 ${PORT} 🚀-------`));
});