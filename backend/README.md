# STSMS Backend

This folder contains the session-authenticated API for teacher task management. It uses the Excel workbook and schema from `feat/database/chesca`.

## Run

From this folder:

```sh
npm install
```

Copy `.env.example` to `.env`, set a long random `SESSION_SECRET`, then run:

```sh
npm start
```

The API listens on port `3000` by default. When the workbook has no users, it creates the documented demo accounts: `teacher@test.com` / `teacher123` and `student@test.com` / `student123`.

## Teacher task endpoints

All task endpoints require a signed-in Teacher session:

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/tasks` | List the signed-in teacher's tasks |
| `POST` | `/api/tasks` | Create a task |
| `PUT` | `/api/tasks/:id` | Edit a task owned by the teacher |
| `DELETE` | `/api/tasks/:id` | Delete a task owned by the teacher |

Create and edit requests use JSON with `title`, `description`, and `deadline` (`YYYY-MM-DD`). Task data is stored in the `Tasks` worksheet.
