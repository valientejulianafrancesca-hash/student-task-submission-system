const Submission = require("../models/submission.model");
const Task = require("../models/task.model");

function provideFeedback(req, res) {
  const feedback = (req.body.feedback || "").trim();
  if (!feedback) return res.status(400).json({ message: "Feedback cannot be empty." });

  const submission = Submission.findById(req.params.id);
  if (!submission) return res.status(404).json({ message: "Submission not found." });

  const task = Task.findTask(submission.taskId);
  if (!task || Number(task.teacherId) !== req.session.user.id) {
    return res.status(403).json({ message: "You cannot review this submission." });
  }

  const updated = Submission.updateFeedback(req.params.id, feedback);
  res.json({ submission: updated, message: "Feedback saved successfully." });
}

function studentFeedback(req, res) {
  const submissions = Submission.allSubmissions()
    .filter(item => Number(item.studentId) === req.session.user.id)
    .map(item => {
      const task = Task.findTask(item.taskId);
      return { ...item, taskTitle: task ? task.title : "Deleted task" };
    });
  res.json({ submissions });
}

module.exports = { provideFeedback, studentFeedback };
