const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const controller = require("../controllers/submission.controller");
const { requireRole } = require("../middleware/auth");

const uploadDir = path.join(__dirname, "../../uploads");
fs.mkdirSync(uploadDir, { recursive: true });
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, `${Date.now()}-${safeName}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }
});

router.get("/student/tasks", requireRole("Student"), controller.studentTasks);
router.get("/teacher", requireRole("Teacher"), controller.listSubmissions);
router.get("/teacher/monitoring", requireRole("Teacher"), controller.monitorSubmissions);
router.post("/:taskId", requireRole("Student"), upload.single("file"), controller.submitWork);
router.get("/:id/file", controller.downloadSubmission);
module.exports = router;
