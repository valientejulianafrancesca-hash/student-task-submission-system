# Student Task and Submission Management System

## User Roles

### Teacher

- Manages classroom activities by creating, editing and deleting tasks.
- Monitors student submissions and their status from the teacher dashboard.
- Reviews submitted work and provides written feedback.
- Downloads a submitted file when the student attaches one.

### Student

- Views assigned activities, descriptions and deadlines.
- Submits work by typing an answer or uploading a file.
- Views submission status and feedback written by the teacher.

Each user logs in and only sees screens for their own role. A teacher cannot use student dashboard features, and a student cannot create, edit or delete tasks or review submissions.

## Basic Workflow

1. The user opens the login page and enters an email and password.
2. The system authenticates the user and redirects a Teacher to `teacher-dashboard.html` or a Student to `student-dashboard.html`.
3. The Teacher creates an activity using the title, description and deadline fields.
4. The activity appears in the teacher's activity list and in the student's assigned activity list.
5. The Student opens the submission form for an activity and can enter an answer or attach a file.
6. The submitted work appears in the teacher's submission table with its student ID, submission date and status.
7. The Teacher opens the submission review page and saves written feedback.
8. The feedback becomes available in the Student Dashboard's Teacher Feedback section.

## Main Modules

### Authentication and Role Access

Handles login, logout and the `/api/auth/me` session check. The frontend redirects unauthenticated users to the login page and prevents users from opening dashboards belonging to another role.

### Activity Management

Allows Teachers to create, edit and delete classroom activities. The activity form uses `title`, `description` and `deadline`. Each activity can display its title, instructions and formatted deadline.

### Student Dashboard

Shows the number of assigned activities, submitted work and pending work. It also lists assigned activities and any feedback submitted by the teacher.

### Submission Management

Lets Students submit a written response and an optional file with a maximum size of 10 MB. The submission record includes the task ID, student ID, submission text and optional file information.

### Submission Monitoring

Tracks submission records in the Teacher Dashboard. Submissions display their task title, student ID, submitted date and status. The teacher dashboard calculates a pending-review count from submissions whose status is not `Reviewed`.

### Feedback

Lets a Teacher enter and save written feedback on the submission review page. The Student Dashboard displays feedback entries and their review date.

> The current frontend displays written feedback but does not include a separate numeric score field or subject field.

## Simple Data Model

The frontend calls JSON API routes and expects the following data structures.

### Users

- `id`: Unique identifier for the user.
- `name`: Display name shown in the dashboard top bar.
- `email`: Login email.
- `password`: Login password stored and validated by the backend.
- `role`: Either `Teacher` or `Student`.

### Activities / Tasks

- `id`: Unique identifier for the activity.
- `title`: Activity name.
- `description`: Activity instructions.
- `deadline`: Activity due date.
- `teacherId`: Identifier of the Teacher who created the activity.

The current activity form and `tasks.js` do not use a separate subject field.

### Submissions

- `id`: Unique identifier for the submission.
- `taskId`: Identifier of the activity being answered.
- `studentId`: Identifier of the Student who submitted.
- `submissionText`: The Student's typed answer.
- `fileName`: Server-side stored file name.
- `originalFileName`: Original name of the uploaded file.
- `submittedAt`: Submission date and time.
- `status`: Submission status used by the interface.

The current UI treats work as `Submitted` once a submission exists. A Teacher Dashboard submission is considered awaiting review when its status is not `Reviewed`.

### Feedback

- `id`: Unique identifier for the feedback entry.
- `submissionId`: Submission receiving the feedback.
- `feedback`: Written feedback from the Teacher.
- `reviewedAt`: Date and time when feedback was saved.

The current frontend does not include or persist a numeric `score` field.

## How the Tables Relate

- One Teacher can create many Activities.
- One Activity can have many Submissions.
- One Student can make many Submissions.
- One Submission belongs to one Activity and one Student.
- A Submission can have feedback from the Teacher.

## Frontend API Routes

| Route | Method | Purpose |
|---|---|---|
| `/api/auth/login` | POST | Authenticate a user |
| `/api/auth/logout` | POST | End the user session |
| `/api/auth/me` | GET | Get the authenticated user |
| `/api/tasks` | GET | List activities |
| `/api/tasks` | POST | Create an activity |
| `/api/tasks/:id` | PUT | Edit an activity |
| `/api/tasks/:id` | DELETE | Delete an activity |
| `/api/submissions/student/tasks` | GET | List activities for a Student |
| `/api/submissions/:taskId` | POST | Submit Student work |
| `/api/submissions/teacher` | GET | List submissions for a Teacher |
| `/api/submissions/:id/file` | GET | Download an attached file |
| `/api/feedback/student` | GET | List feedback for a Student |
| `/api/feedback/:submissionId` | PUT | Save Teacher feedback |

## Implementation Note

The repository contains the HTML, CSS and JavaScript frontend, but no backend server or API implementation is included in the currently visible project files. The routes above are expected by `js/api.js` and must be implemented and connected to persistent storage for the complete system to operate.
