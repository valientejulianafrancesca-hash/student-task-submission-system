const router = require("express").Router();
const controller = require("../controllers/feedback.controller");
const { requireRole } = require("../middleware/auth");

router.get("/student", requireRole("Student"), controller.studentFeedback);
router.put("/:id", requireRole("Teacher"), controller.provideFeedback);
module.exports = router;
