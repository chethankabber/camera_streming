const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const RECORDINGS_PATH = process.env.RECORDINGS_PATH;


router.get("/", (req, res) => {
  const { camera } = req.query;
  if (!camera) return res.status(400).json({ error: "camera is required" });

  const camPath = path.join(RECORDINGS_PATH, camera);
  if (!fs.existsSync(camPath)) return res.json([]);

  const files = fs.readdirSync(camPath).filter((f) => f.endsWith(".mp4"));
  res.json(files);
});

// GET /api/recordings/file?camera=cam1&file=2026-04-07_10-04-40.mp4
router.get("/file", (req, res) => {
  const { camera, file } = req.query;
  if (!camera || !file) return res.status(400).json({ error: "camera and file required" });

  // Block path traversal
  if (file.includes("..") || file.includes("/") || file.includes("\\")) {
    return res.status(400).json({ error: "Invalid file name" });
  }

  const filePath = path.join(RECORDINGS_PATH, camera, file);
  if (!fs.existsSync(filePath)) return res.status(404).json({ error: "File not found" });

  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunkSize = end - start + 1;

    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunkSize,
      "Content-Type": "video/mp4",
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
  } else {
    res.writeHead(200, {
      "Content-Length": fileSize,
      "Content-Type": "video/mp4",
    });
    fs.createReadStream(filePath).pipe(res);
  }
});

module.exports = router;