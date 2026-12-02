const { readSheet, writeSheet, nextId } = require("../config/db");

function findByEmail(email) {
  return readSheet("Users").find(user =>
    String(user.email).toLowerCase() === String(email).toLowerCase()
  );
}

function findById(id) {
  return readSheet("Users").find(user => Number(user.id) === Number(id));
}

function createUser(user) {
  const users = readSheet("Users");
  const newUser = { id: nextId("Users"), ...user };
  users.push(newUser);
  writeSheet("Users", users);
  return newUser;
}

module.exports = { findByEmail, findById, createUser };
