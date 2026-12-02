const { readSheet, writeSheet, nextId } = require("../config/db");

function allSubmissions() {
  return readSheet("Submissions");
}

function findById(id) {
  return allSubmissions().find(item => Number(item.id) === Number(id));
}

function findForStudent(taskId, studentId) {
  return allSubmissions().find(item =>
    Number(item.taskId) === Number(taskId) &&
    Number(item.studentId) === Number(studentId)
  );
}

function saveSubmission(data) {
  const rows = allSubmissions();
  const existingIndex = rows.findIndex(item =>
    Number(item.taskId) === Number(data.taskId) &&
    Number(item.studentId) === Number(data.studentId)
  );

  if (existingIndex >= 0) {
    rows[existingIndex] = {
      ...rows[existingIndex],
      ...data,
      id: Number(rows[existingIndex].id)
    };
    writeSheet("Submissions", rows);
    return rows[existingIndex];
  }

  const submission = { id: nextId("Submissions"), ...data };
  rows.push(submission);
  writeSheet("Submissions", rows);
  return submission;
}

function updateFeedback(id, feedback) {
  const rows = allSubmissions();
  const index = rows.findIndex(item => Number(item.id) === Number(id));
  if (index < 0) return null;
  rows[index].feedback = feedback;
  rows[index].status = "Reviewed";
  rows[index].reviewedAt = new Date().toISOString();
  writeSheet("Submissions", rows);
  return rows[index];
}

module.exports = { allSubmissions, findById, findForStudent, saveSubmission, updateFeedback };
