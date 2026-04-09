const Camera = require("../models/Camera");


const getAllCameras = async (req, res) => {
  console.log("Fetching all cameras..........");
  console.table({ method: req.method, path: req.path });
  try {
    const cameras = await Camera.find().sort({ createdAt: 1 });
    res.json(cameras);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const getCameraById = async (req, res) => {
  console.log(`Fetching camera with id ${req.params.id}`);
  console.table({ id: req.params.id });

  try {
    const camera = await Camera.findById(req.params.id);
    if (!camera) return res.status(404).json({ error: "Camera not found" });
    res.json(camera);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const createCamera = async (req, res) => {
  console.log("Received camera data:");
  console.table(req.body);
  try {
    const { name, ip, location } = req.body;

    if (!name || !ip) {
      return res.status(400).json({ error: "name and ip are required" });
    }

    // 👇 AUTO GENERATION
    const cameraPath = name.toLowerCase().replace(/\s+/g, "");
    
    const stream = `http://localhost:8888/${ip}/index.m3u8`;
    const status = "online";
    const port = "554";

    const camera = await Camera.create({
      name,
      ip,
      location,
      port,
      stream,
      status,
    });

    console.log("Camera created:", camera);
    res.status(201).json(camera);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT 
const updateCamera = async (req, res) => {
  console.log(`Updating camera with id ${req.params.id}`);
  console.table({ id: req.params.id, ...req.body });
  try {
    const { name, ip, port, location, stream, status } = req.body;

    const camera = await Camera.findByIdAndUpdate(
      req.params.id,
      { name, ip, port, location, stream, status },
      { new: true, runValidators: true }
    );

    if (!camera) return res.status(404).json({ error: "Camera not found" });
    res.json(camera);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH 
const updateCameraStatus = async (req, res) => {
  console.log(`Updating status of camera ${req.params.id} to ${req.body.status}`);
  try {
    const { status } = req.body;
    if (!["online", "offline", "warning"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const camera = await Camera.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!camera) return res.status(404).json({ error: "Camera not found" });
    res.json(camera);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const deleteCamera = async (req, res) => {
  console.log("--X-- Deleting camera --X--");
  console.log(`Deleting camera with id ${req.params.id} ${req.method}`);
  try {
    const camera = await Camera.findByIdAndDelete(req.params.id);
    if (!camera) return res.status(404).json({ error: "Camera not found" });
    res.json({ message: "Camera deleted", id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAllCameras,
  getCameraById,
  createCamera,
  updateCamera,
  updateCameraStatus,
  deleteCamera,
};