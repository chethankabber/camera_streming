const express = require("express");
const router = express.Router();
const {
  getAllCameras,
  getCameraById,
  createCamera,
  updateCamera,
  updateCameraStatus,
  deleteCamera,
} = require("../controllers/cameraController");

router.get("/getAllCameras",          getAllCameras);
router.get("/getCameraById/:id",       getCameraById);
router.post("/createCamera",         createCamera);
router.put("/updateCamera/:id",       updateCamera);
router.patch("/updateCameraStatus/:id", updateCameraStatus);
router.delete("/deleteCamera/:id",    deleteCamera);

module.exports = router;