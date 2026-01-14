const express = require("express");
const multer = require("multer");
const { Worker } = require("worker_threads");
const path = require("path");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), (req, res) => {
  const worker = new Worker(
    path.resolve(__dirname, "../workers/fileWorker.js"),
    { workerData: { filePath: req.file.path } }
  );

  worker.on("message", msg => res.json({ success: true, msg }));
  worker.on("error", err => res.status(500).json(err));
});

module.exports = router;
