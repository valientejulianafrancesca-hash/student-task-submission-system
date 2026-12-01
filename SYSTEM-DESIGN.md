SYSTEM-DESIGN.md
User Roles

Teacher

Manages classroom activities by creating, editing and deleting tasks.
Monitors student submissions and their statuses.
Gives scores and written feedback on submitted work.

Student

Views assigned tasks and their due dates.
Submits work by uploading a file or typing an answer.
Views the score and feedback given by the teacher.

Each user logs in and only sees the screens for their own role. A teacher cannot use student screens, and a student cannot manage tasks or grade work.

Basic Workflow
The user logs in and selects their role (Teacher or Student).
The Teacher creates a task with a title, subject, due date and instructions. The task then appears on the students' dashboards.
The Student opens the task and views its details. The status is Pending.
The Student submits their work, and the status changes to Submitted.
The Teacher opens the submission, reviews it, and enters a score and feedback.
The status changes to Graded, and the Student can view the score and feedback.
Main Modules
Authentication and Role Access: Handles login and makes sure each user sees only the pages for their role.
Task Management: Lets teachers create, edit and delete learning activities.
Student Dashboard: Shows students their assigned tasks, due dates and current statuses.
Submission Management: Lets students submit work and lets teachers view all submissions.
Status Monitoring: Tracks each submission as Pending, Submitted or Graded so teachers can see who has and hasn't submitted.
Feedback and Grading: Lets teachers give scores and comments, and lets students read them.
Simple Database Tables

Users

id: unique identifier for each user.
name: the user's full name.
email: the login email.
password: the login password, stored hashed.
role: either Teacher or Student.

Tasks

id: unique identifier for each task.
title: the name of the task.
subject: the subject the task belongs to.
description: the instructions for the task.
due_date: the deadline.
teacher_id: the teacher who created the task, linked to Users.

Submissions

id: unique identifier for each submission.
task_id: the task being answered, linked to Tasks.
student_id: the student who submitted, linked to Users.
file_path: the uploaded file, if any.
answer_text: the typed answer, if any.
status: Pending, Submitted or Graded.
submitted_at: the date and time of submission.

Feedback

id: unique identifier for each feedback entry.
submission_id: the submission being graded, linked to Submissions.
score: the grade given by the teacher.
comments: the teacher's written feedback.
graded_at: the date and time it was graded.

How the tables relate

One Teacher can create many Tasks.
One Task can have many Submissions, one from each Student.
One Student can make many Submissions.
One Submission has one Feedback entry.
