const Task = require("../models/task.model");
const Submission = require("../models/submission.model");

function getStatus(task, submittedAt) {
  const deadline = new Date(`${task.deadline}T23:59:59`);
  if (!submittedAt) return deadline < new Date() ? "Late" : "Pending";
  return new Date(submittedAt) > deadline ? "Late" : "Submitted";
}

// GET /api/submissions/student/tasks - all tasks with this student's submission
function studentTasks(req, res) {
  const tasks = Task.allTasks().map(task => {
    const submission = Submission.findForStudent(task.id, req.session.user.id);
    return {
      ...task,
      submission: submission || null,
      status: submission ? submission.status : getStatus(task, "")
    };
  });
  res.json({ tasks });
}

// POST /api/submissions/:taskId - submit text and/or a file
function submitWork(req, res) {
  const task = Task.findTask(req.params.taskId);
  if (!task) return res.status(404).json({ message: "Task not found." });

  const submissionText = (req.body.submissionText || "").trim();
  if (!submissionText && !req.file) {
    return res.status(400).json({ message: "Enter your answer or attach a file." });
  }

  const submittedAt = new Date().toISOString();
  const submission = Submission.saveSubmission({
    taskId: Number(task.id),
    studentId: req.session.user.id,
    submissionText,
    fileName: req.file ? req.file.filename : "",
    originalFileName: req.file ? req.file.originalname : "",
    status: getStatus(task, submittedAt),
    feedback: "",
    submittedAt,
    reviewedAt: ""
  });

  res.status(201).json({ submission, message: "Your work has been submitted." });
}

module.exports = { studentTasks, submitWork };
