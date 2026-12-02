const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

const ROOT = path.resolve(__dirname, "../../../");
const DATABASE_DIR = path.join(ROOT, "database");
const DATABASE_FILE = path.join(DATABASE_DIR, "stsms_database.xlsx");

const SHEETS = {
  Users: ["id", "name", "email", "password", "role"],
  Tasks: ["id", "title", "description", "deadline", "teacherId", "createdAt"],
  Submissions: [
    "id", "taskId", "studentId", "submissionText", "fileName",
    "originalFileName", "status", "feedback", "submittedAt", "reviewedAt"
  ]
};

function ensureDatabase() {
  fs.mkdirSync(DATABASE_DIR, { recursive: true });

  if (!fs.existsSync(DATABASE_FILE)) {
    const workbook = XLSX.utils.book_new();

    Object.entries(SHEETS).forEach(([sheetName, headers]) => {
      const sheet = XLSX.utils.aoa_to_sheet([headers]);
      XLSX.utils.book_append_sheet(workbook, sheet, sheetName);
    });

    XLSX.writeFile(workbook, DATABASE_FILE);
  }

  const workbook = XLSX.readFile(DATABASE_FILE);
  let changed = false;

  Object.entries(SHEETS).forEach(([sheetName, headers]) => {
    if (!workbook.Sheets[sheetName]) {
      workbook.Sheets[sheetName] = XLSX.utils.aoa_to_sheet([headers]);
      workbook.SheetNames.push(sheetName);
      changed = true;
    }
  });

  if (changed) XLSX.writeFile(workbook, DATABASE_FILE);
}

function readSheet(sheetName) {
  ensureDatabase();
  const workbook = XLSX.readFile(DATABASE_FILE);
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) throw new Error(`Worksheet "${sheetName}" was not found.`);
  return XLSX.utils.sheet_to_json(sheet, { defval: "" });
}

function writeSheet(sheetName, rows) {
  ensureDatabase();
  const workbook = XLSX.readFile(DATABASE_FILE);
  const headers = SHEETS[sheetName];
  const normalized = rows.map(row => {
    const result = {};
    headers.forEach(key => result[key] = row[key] ?? "");
    return result;
  });
  workbook.Sheets[sheetName] = XLSX.utils.json_to_sheet(normalized, { header: headers });
  if (!workbook.SheetNames.includes(sheetName)) workbook.SheetNames.push(sheetName);
  XLSX.writeFile(workbook, DATABASE_FILE);
}

function nextId(sheetName) {
  const rows = readSheet(sheetName);
  return rows.reduce((max, row) => Math.max(max, Number(row.id) || 0), 0) + 1;
}

module.exports = { readSheet, writeSheet, nextId, DATABASE_FILE, ensureDatabase };
