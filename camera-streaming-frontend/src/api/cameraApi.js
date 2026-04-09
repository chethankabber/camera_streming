// api/cameraApi.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 10000,
});

// ── Camera API ───────────────────────────────────────────

export const fetchAllCameras = () =>
  api.get("/cameras/getAllCameras").then((r) => r.data);

export const fetchCameraById = (id) =>
  api.get(`/cameras/getCameraById/${id}`).then((r) => r.data);

export const createCamera = (data) =>
  api.post("/cameras/createCamera", data).then((r) => r.data);

export const updateCamera = (id, data) =>
  api.put(`/cameras/updateCamera/${id}`, data).then((r) => r.data);

export const updateCameraStatus = (id, status) =>
  api.patch(`/cameras/updateCameraStatus/${id}`, { status }).then((r) => r.data);

export const deleteCamera = (id) =>
  api.delete(`/cameras/deleteCamera/${id}`).then((r) => r.data);

// ── Recording API ────────────────────────────────────────

export const fetchRecordings = (camera) =>
  api.get(`/cameras/recordings?camera=${camera}`).then((r) => r.data);

export const getRecordingFileUrl = (camera, file) =>
  `http://localhost:5000/api/cameras/recordings/file?camera=${camera}&file=${file}`;