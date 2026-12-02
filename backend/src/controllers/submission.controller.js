const Task = require("../models/task.model");
const Submission = require("../models/submission.model");
const { readSheet } = require("../config/db");

function getStatus(task, submittedAt) {
  const deadline = new Date(`${task.deadline}T23:59:59`);
  if (!submittedAt) return deadline < new Date() ? "Late" : "Pending";
  return new Date(submittedAt) > deadline ? "Late" : "Submitted";
}

function studentTasks(req, res) {
  const tasks = Task.allTasks().map(task => {
    const submission = Submission.findForStudent(task.id, req.session.user.id);
    return {
      ...task,
      submission: submission || null,
      status: getStatus(task, submission ? submission.submittedAt : "")
    };
  });
  res.json({ tasks });
}

function listSubmissions(req, res) {
  const tasks = Task.allTasks().filter(task => Number(task.teacherId) === req.session.user.id);
  const taskIds = tasks.map(task => Number(task.id));
  const submissions = Submission.allSubmissions()
    .filter(item => taskIds.includes(Number(item.taskId)))
    .map(item => {
      const task = tasks.find(t => Number(t.id) === Number(item.taskId));
      return { ...item, taskTitle: task ? task.title : "Deleted task" };
    });
  res.json({ submissions });
}

function monitorSubmissions(req, res) {
  const teacherTasks = Task.allTasks().filter(task =>
    Number(task.teacherId) === req.session.user.id
  );
  const students = readSheet("Users").filter(user => user.role === "Student");
  const allSubmissions = Submission.allSubmissions();

  const monitoring = teacherTasks.flatMap(task => students.map(student => {
    const submission = allSubmissions.find(item =>
      Number(item.taskId) === Number(task.id) &&
      Number(item.studentId) === Number(student.id)
    );

    return {
      taskId: Number(task.id),
      taskTitle: task.title,
      deadline: task.deadline,
      studentId: Number(student.id),
      studentName: student.name,
      submissionId: submission ? Number(submission.id) : null,
      submittedAt: submission ? submission.submittedAt : "",
      status: getStatus(task, submission ? submission.submittedAt : ""),
      feedback: submission ? submission.feedback : "",
      reviewedAt: submission ? submission.reviewedAt : ""
    };
  }));

  res.json({ monitoring });
}

function submitWork(req, res) {
  const task = Task.findTask(req.params.taskId);
  if (!task) return res.status(404).json({ message: "Task not found." });

  const submissionText = (req.body.submissionText || "").trim();
  if (!submissionText && !req.file) {
    return res.status(400).json({ message: "Enter your answer or attach a file." });
  }

  const submittedAt = new Date().toISOString();
  const status = new Date(submittedAt) > new Date(`${task.deadline}T23:59:59`) ? "Late" : "Submitted";

  const submission = Submission.saveSubmission({
    taskId: Number(task.id),
    studentId: req.session.user.id,
    submissionText,
    fileName: req.file ? req.file.filename : "",
    originalFileName: req.file ? req.file.originalname : "",
    status,
    feedback: "",
    submittedAt,
    reviewedAt: ""
  });

  res.status(201).json({ submission, message: "Your work has been submitted." });
}

function downloadSubmission(req, res) {
  const submission = Submission.findById(req.params.id);
  if (!submission || !submission.fileName) return res.status(404).send("File not found.");

  const isOwner = req.session.user.role === "Student" &&
    Number(submission.studentId) === req.session.user.id;
  const task = Task.findTask(submission.taskId);
  const isTeacher = req.session.user.role === "Teacher" && task &&
    Number(task.teacherId) === req.session.user.id;

  if (!isOwner && !isTeacher) return res.status(403).send("Access denied.");

  const path = require("path");
  const filePath = path.join(__dirname, "../../uploads", submission.fileName);
  res.download(filePath, submission.originalFileName || submission.fileName);
}

module.exports = { studentTasks, listSubmissions, monitorSubmissions, submitWork, downloadSubmission };
