const { readSheet, writeSheet, nextId } = require("../config/db");

function allTasks() {
  return readSheet("Tasks");
}

function findTask(id) {
  return allTasks().find(task => Number(task.id) === Number(id));
}

function findForTeacher(teacherId) {
  return allTasks().filter(task => Number(task.teacherId) === Number(teacherId));
}

function createTask(data) {
  const task = { id: nextId("Tasks"), ...data };
  const tasks = allTasks();
  tasks.push(task);
  writeSheet("Tasks", tasks);
  return task;
}

function updateTask(id, changes) {
  const tasks = allTasks();
  const index = tasks.findIndex(task => Number(task.id) === Number(id));
  if (index < 0) return null;

  tasks[index] = { ...tasks[index], ...changes, id: Number(tasks[index].id) };
  writeSheet("Tasks", tasks);
  return tasks[index];
}

function deleteTask(id) {
  const tasks = allTasks();
  const index = tasks.findIndex(task => Number(task.id) === Number(id));
  if (index < 0) return null;

  const [deletedTask] = tasks.splice(index, 1);
  writeSheet("Tasks", tasks);
  return deletedTask;
}

module.exports = { allTasks, findTask, findForTeacher, createTask, updateTask, deleteTask };
