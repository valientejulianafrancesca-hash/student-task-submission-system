# Student Task and Submission Management System (STSMS)

## Project Overview

The **Student Task and Submission Management System (STSMS)** is a web-based application designed to help teachers manage classroom activities and monitor student submissions. It provides a centralized platform where teachers can create and manage activities, while students can view assigned tasks, submit their work, and receive feedback.

The system aims to make classroom task management more organized, accessible, and efficient through a simple and user-friendly interface.

## Objectives

The main objectives of STSMS are:

- To provide a centralized platform for managing classroom activities and assignments.
- To allow teachers to create, edit, and delete student activities.
- To enable students to view assigned activities and submit their work online.
- To help teachers monitor student submissions and review submitted work.
- To provide a feedback feature that allows teachers to give comments on student submissions.
- To improve communication and organization between teachers and students.

## Features

### 1. User Authentication
- Secure login for teachers and students.
- Role-based access to the appropriate dashboard.
- Session-based authentication.
- Logout functionality.

### 2. Teacher Dashboard
- View created classroom activities.
- Create new activities with titles, descriptions, and deadlines.
- Edit existing activities.
- Delete activities.
- View student submissions.
- Monitor the number of activities, submissions, and submissions awaiting review.

### 3. Student Dashboard
- View assigned classroom activities.
- Check activity descriptions and deadlines.
- Submit answers or written responses.
- Upload files as activity attachments.
- Monitor submitted and pending activities.
- View teacher feedback on submitted work.

### 4. Submission Management
- Accept written responses and file attachments.
- Support file uploads up to 10 MB.
- Automatically identify submissions as submitted or late based on the activity deadline.
- Allow teachers to review student submissions.
- Allow authorized users to download attached files.

### 5. Teacher Feedback
- Allow teachers to provide feedback on student submissions.
- Save feedback for future reference.
- Allow students to view feedback through their dashboard.

## Technologies Used

The system uses the following technologies:

| Technology | Purpose |
|---|---|
| HTML5 | Structures the web pages and system interface. |
| CSS3 | Handles the system's layout, styling, and design. |
| JavaScript | Implements frontend functionality and interactions. |
| Node.js | Provides the backend runtime environment. |
| Express.js | Handles server operations and API routes. |
| Excel (.xlsx) | Stores user accounts, activities, and submissions. |
| SheetJS (xlsx) | Reads and writes data in Excel workbooks. |
| bcryptjs | Hashes and verifies user passwords. |
| express-session | Manages user sessions and authentication. |
| Multer | Handles student file uploads. |
| dotenv | Manages environment variables. |


## How to Run the System

### Prerequisites

Before running the application, make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git (optional, for cloning the repository)
- A code editor such as Visual Studio Code

### Step 1: Clone the Repository

Open your terminal and run:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd stsms_project
```

### Step 2: Navigate to the Backend Folder

```bash
cd backend
```

### Step 3: Install Dependencies

Run the following command:

```bash
npm install
```

This installs the required backend packages and dependencies.

### Step 4: Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Copy the contents of `.env.example` and configure the following:

```env
PORT=3000
SESSION_SECRET=your-own-long-random-secret
```

Save the file.

### Step 5: Start the Application

Run the following command:

```bash
npm start
```

For development mode, you can use:

```bash
npm run dev
```

### Step 6: Open the System

Once the server is running, open your browser and visit:

```text
http://localhost:3000
```

The system will automatically redirect users to the login page or their corresponding dashboard.

## Demo Accounts

The system automatically creates demo accounts when the database has no existing users.

| User Role | Email | Password |
|---|---|---|
| Teacher | teacher@test.com | teacher123 |
| Student | student@test.com | student123 |

**Note:** These accounts are intended for testing and demonstration purposes.

## Database

STSMS uses an Excel workbook (`stsms_database.xlsx`) as its database.

The workbook contains the following worksheets:

- **Users** – Stores user information, email addresses, hashed passwords, and user roles.
- **Tasks** – Stores classroom activities, descriptions, deadlines, and teacher information.
- **Submissions** – Stores student responses, uploaded file references, submission statuses, and teacher feedback.

The system automatically initializes the required database file and worksheets when the backend starts.

## Project Information

**System Name:** Student Task and Submission Management System (STSMS)

**Project Type:** Web-Based Application

**Architecture:** Frontend and Backend

**Database:** Microsoft Excel (.xlsx)

**Backend:** Node.js and Express.js

**Frontend:** HTML, CSS, and JavaScript

---

*STSMS aims to provide a more organized and convenient way of managing classroom activities, student submissions, and teacher feedback through a centralized web-based platform.*
