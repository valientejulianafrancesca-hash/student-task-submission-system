const bcrypt = require("bcryptjs");
const User = require("../models/user.model");

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const user = User.findByEmail(email.trim());
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  req.session.user = {
    id: Number(user.id),
    name: user.name,
    email: user.email,
    role: user.role
  };
  res.json({ user: req.session.user });
}

function me(req, res) {
  res.json({ user: req.session.user || null });
}

function logout(req, res) {
  req.session.destroy(() => {
    res.clearCookie("stsms.sid");
    res.json({ message: "Logged out successfully." });
  });
}

module.exports = { login, me, logout };
