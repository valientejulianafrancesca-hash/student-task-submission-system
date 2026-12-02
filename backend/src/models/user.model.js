const { readSheet, writeSheet, nextId } = require("../config/db");

function allUsers() {
  return readSheet("Users");
}

function findByEmail(email) {
  return allUsers().find(user =>
    String(user.email).toLowerCase() === String(email).toLowerCase()
  );
}

function findById(id) {
  return allUsers().find(user => Number(user.id) === Number(id));
}

function createUser(user) {
  const users = allUsers();
  const newUser = { id: nextId("Users"), ...user };
  users.push(newUser);
  writeSheet("Users", users);
  return newUser;
}

module.exports = { allUsers, findByEmail, findById, createUser };
