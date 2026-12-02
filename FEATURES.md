# Student Task and Submission Management System

## System Features

This document lists the main features and functionalities of the Student Task and Submission Management System based on the current project implementation.

The system supports two main roles: **Teacher** and **Student**. Teachers manage activities and review submissions, while students view assigned activities and submit their work.

## 1. Authentication and Role Management

| Feature | Description | Current Status |
|---|---|---|
| User Login | Authenticates a user using email and password credentials. | Frontend implemented |
| Role-Based Login Redirect | Sends Teachers to the Teacher Dashboard and Students to the Student Dashboard. | Frontend implemented |
| Authenticated User Check | Loads the current user from `/api/auth/me`. | Frontend implemented |
| Protected Role Pages | Redirects users if they try to open a dashboard or review page assigned to another role. | Frontend implemented |
| User Logout | Sends a logout request and returns the user to the login page. | Frontend implemented |
| Invalid Login Feedback | Displays an error message when authentication fails. | Frontend implemented |

## 2. Teacher Features

| Feature | Description | Current Status |
|---|---|---|
| Teacher Dashboard | Displays teacher activities, submission totals and pending-review totals. | Frontend implemented |
| Create Activity | Creates an activity using a title, description and deadline. | Frontend implemented |
| Edit Activity | Opens an existing activity in the form and saves changes. | Frontend implemented |
| Delete Activity | Deletes an activity after confirmation. | Frontend implemented |
| View Created Activities | Lists activities created in the Teacher Dashboard. | Frontend implemented |
| View Student Submissions | Lists submitted activities, student IDs, submission dates and statuses. | Frontend implemented |
| Monitor Pending Reviews | Calculates and displays the number of submissions that are not reviewed. | Frontend implemented |
| Open Submission Details | Opens the submission review page for a selected student submission. | Frontend implemented |
| Download Submitted Files | Provides a download link for an attached submission file. | Frontend implemented |
| Provide Written Feedback | Saves feedback for a selected student submission. | Frontend implemented |

## 3. Student Features

| Feature | Description | Current Status |
|---|---|---|
| Student Dashboard | Displays assigned activity, submitted and pending counts. | Frontend implemented |
| View Assigned Activities | Lists activities that are available to the logged-in student. | Frontend implemented |
| View Activity Details | Displays activity title, instructions and deadline. | Frontend implemented |
| Submit Written Answer | Allows a student to enter answer text in the submission form. | Frontend implemented |
| Upload Submission File | Allows a student to attach an optional file to a submission. | Frontend implemented |
| Submission Status | Displays whether work has been submitted or is still pending. | Frontend implemented |
| View Submission State | Reloads the Student Dashboard after submission to reflect submitted work. | Frontend implemented |
| View Teacher Feedback | Lists feedback returned for the student's submitted activities. | Frontend implemented |

## 4. Activity Management

The activity form contains the following fields:

| Field | Description |
|---|---|
| Activity Title | Name of the classroom activity |
| Description and Instructions | Details and requirements for the activity |
| Deadline | Due date selected with a date input |

The interface does not currently provide a separate subject or score field.

## 5. Submission and Feedback Management

Each submission shown in the system contains or references:

- Submission ID
- Task or activity ID
- Student ID
- Written submission text
- Original uploaded file name
- Server-side file name
- Submission date
- Submission status
- Teacher feedback
- Feedback review date

Submission statuses displayed by the frontend include `Submitted` and `Reviewed`. The status used for the teacher pending-review count is determined by whether the status is not `Reviewed`.

## 6. Interface Features

| Feature | Description |
|---|---|
| Login Page | Provides a welcome card, credentials form and demo account information. |
| Teacher Dashboard | Provides activity statistics, an activity list and a submission table. |
| Student Dashboard | Provides assignment statistics, assigned activity cards and feedback cards. |
| Activity Form | Provides create and edit modes for classroom activities. |
| Submission Modal | Opens over the Student Dashboard for entering an answer or selecting a file. |
| Submission Review Page | Displays submitted content and a feedback form for the Teacher. |
| Responsive Styling | Uses reusable base and page CSS styles for desktop and smaller screens. |
| Dynamic Dates | Formats stored dates for display. |
| Dynamic HTML Escaping | Escapes user-provided values before rendering them in lists and tables. |

## 7. API-Based Features

The frontend is organized around the following API feature groups:

| API Area | Operations |
|---|---|
| Authentication | Login, logout and authenticated-user lookup |
| Activities | List, create, edit and delete activities |
| Student Submissions | List assigned activities and submit work |
| Teacher Submissions | List submissions and retrieve attached files |
| Feedback | Save teacher feedback and list feedback for a student |

## 8. Feature Limitations

The current project folder contains frontend HTML, CSS and JavaScript files. It does not include the backend API implementation or a database in the visible files.

As a result, the following items are required for the complete feature set to work end-to-end:

- A backend for the `/api/auth`, `/api/tasks`, `/api/submissions` and `/api/feedback` routes
- Persistent storage for users, activities, submissions and feedback
- Server-side authentication and role authorization
- Server-side file upload storage and download handling
- Validation and file-size enforcement on the server
- A database-backed submission status workflow

## 9. Conclusion

The implemented frontend provides the complete user interface structure for Teacher and Student workflows. It supports login and role navigation, classroom activity management, student submissions, submission review, feedback display and logout.

The backend and database must be implemented and connected to the existing API calls to make these features operate as a persistent, end-to-end system.
