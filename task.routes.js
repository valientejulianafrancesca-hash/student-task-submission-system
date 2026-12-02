const router = require("express").Router();
const controller = require("../controllers/task.controller");
const { requireRole } = require("../middleware/auth");

router.get("/", controller.listTasks);
router.post("/", requireRole("Teacher"), controller.createTask);
router.put("/:id", requireRole("Teacher"), controller.updateTask);
router.delete("/:id", requireRole("Teacher"), controller.deleteTask);
module.exports = router;
