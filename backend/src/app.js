const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const User = require("./models/user.model");
const Task = require("./models/task.model");

const DEMO_USERS = [
  { name: "Teacher", email: "teacher@test.com", password: "teacher123", role: "Teacher" },
  { name: "Student", email: "student@test.com", password: "student123", role: "Student" }
];

function requireRole(role) {
  return (req, res, next) => {
    if (!req.session.user) {
      return res.status(401).json({ message: "Please log in to continue." });
    }

    if (req.session.user.role !== role) {
      return res.status(403).json({ message: "You are not allowed to perform this action." });
    }

    next();
  };
}

function parseId(value) {
  if (!/^[1-9]\d*$/.test(String(value))) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}

function validateTask(body) {
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description = typeof body.description === "string" ? body.description.trim() : "";
  const deadline = typeof body.deadline === "string" ? body.deadline : "";
  const parsedDeadline = new Date(`${deadline}T00:00:00.000Z`);

  if (!title || title.length > 100) {
    return { error: "Title is required and must be 100 characters or fewer." };
  }
  if (!description || description.length > 10000) {
    return { error: "Description is required and must be 10,000 characters or fewer." };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(deadline) ||
      Number.isNaN(parsedDeadline.getTime()) ||
      parsedDeadline.toISOString().slice(0, 10) !== deadline) {
    return { error: "A valid deadline is required." };
  }

  return { task: { title, description, deadline } };
}

function createApp(options = {}) {
  const sessionSecret = options.sessionSecret || process.env.SESSION_SECRET;
  if (!sessionSecret) throw new Error("SESSION_SECRET must be set before starting the server.");

  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "1mb" }));
  app.use(session({
    name: "connect.sid",
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 8 * 60 * 60 * 1000
    }
  }));

  app.post("/api/auth/login", (req, res, next) => {
    const email = typeof req.body.email === "string" ? req.body.email.trim() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = User.findByEmail(email);
    if (!user || !bcrypt.compareSync(password, String(user.password))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    req.session.regenerate(error => {
      if (error) return next(error);
      req.session.user = { id: Number(user.id), name: user.name, role: user.role };
      req.session.save(saveError => {
        if (saveError) return next(saveError);
        res.json({ user: req.session.user });
      });
    });
  });
  app.post("/api/auth/logout", (req, res, next) => {
    req.session.destroy(error => {
      if (error) return next(error);
      res.clearCookie("connect.sid");
      res.json({ message: "Logged out successfully." });
    });
  });
  app.get("/api/auth/me", (req, res) => {
    res.json({ user: req.session.user || null });
  });

  app.use("/api/tasks", requireRole("Teacher"));
  app.get("/api/tasks", (req, res) => {
    res.json({ tasks: Task.findForTeacher(req.session.user.id) });
  });
  app.post("/api/tasks", (req, res) => {
    const result = validateTask(req.body || {});
    if (result.error) return res.status(400).json({ message: result.error });

    const task = Task.createTask({
      ...result.task,
      teacherId: Number(req.session.user.id),
      createdAt: new Date().toISOString()
    });
    res.status(201).json({ task });
  });
  app.put("/api/tasks/:id", (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: "Invalid task ID." });

    const existing = Task.findTask(id);
    if (!existing) return res.status(404).json({ message: "Task not found." });
    if (Number(existing.teacherId) !== Number(req.session.user.id)) {
      return res.status(403).json({ message: "You cannot edit this task." });
    }

    const result = validateTask(req.body || {});
    if (result.error) return res.status(400).json({ message: result.error });
    res.json({ task: Task.updateTask(id, result.task) });
  });
  app.delete("/api/tasks/:id", (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return res.status(400).json({ message: "Invalid task ID." });

    const existing = Task.findTask(id);
    if (!existing) return res.status(404).json({ message: "Task not found." });
    if (Number(existing.teacherId) !== Number(req.session.user.id)) {
      return res.status(403).json({ message: "You cannot delete this task." });
    }

    Task.deleteTask(id);
    res.status(204).end();
  });

  app.use("/api", (_req, res) => res.status(404).json({ message: "API endpoint not found." }));

  app.use((error, _req, res, _next) => {
    console.error(error);
    res.status(500).json({ message: "An unexpected server error occurred." });
  });

  return app;
}

async function seedDemoUsers() {
  if (User.allUsers().length > 0) return;

  for (const demoUser of DEMO_USERS) {
    User.createUser({
      ...demoUser,
      password: await bcrypt.hash(demoUser.password, 10)
    });
  }
}

module.exports = { createApp, seedDemoUsers };
