const Task = require("../models/task.model");
const Submission = require("../models/submission.model");

function listTasks(req, res) {
  const tasks = Task.allTasks();
  if (req.session.user.role === "Teacher") {
    return res.json({ tasks: tasks.filter(task => Number(task.teacherId) === req.session.user.id) });
  }
  res.json({ tasks });
}

function createTask(req, res) {
  const { title, description, deadline } = req.body;
  if (!title || !description || !deadline) {
    return res.status(400).json({ message: "Title, description, and deadline are required." });
  }
  const task = Task.createTask({
    title: title.trim(),
    description: description.trim(),
    deadline,
    teacherId: req.session.user.id,
    createdAt: new Date().toISOString()
  });
  res.status(201).json({ task });
}

function updateTask(req, res) {
  const existing = Task.findTask(req.params.id);
  if (!existing || Number(existing.teacherId) !== req.session.user.id) {
    return res.status(404).json({ message: "Task not found." });
  }
  const { title, description, deadline } = req.body;
  const task = Task.updateTask(req.params.id, {
    title: title ?? existing.title,
    description: description ?? existing.description,
    deadline: deadline ?? existing.deadline
  });
  res.json({ task });
}

function deleteTask(req, res) {
  const existing = Task.findTask(req.params.id);
  if (!existing || Number(existing.teacherId) !== req.session.user.id) {
    return res.status(404).json({ message: "Task not found." });
  }
  Task.deleteTask(req.params.id);
  const remaining = Submission.allSubmissions().filter(item => Number(item.taskId) !== Number(req.params.id));
  const { writeSheet } = require("../config/db");
  writeSheet("Submissions", remaining);
  res.json({ message: "Task deleted." });
}

module.exports = { listTasks, createTask, updateTask, deleteTask };
