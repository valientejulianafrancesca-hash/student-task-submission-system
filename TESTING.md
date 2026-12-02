# Student Task and Submission Management System – Test Results

## 1. Overview

- This document presents the test cases and results for the Student Task and Submission Management System.
- Testing was conducted to verify the system's core functionalities, including:
  - User authentication
  - Role-based access
  - Activity management
  - Student submissions
  - Submission monitoring
  - Teacher feedback

## 2. Test Results

- **TC-001: User Login**
  - **Expected result:** User is authenticated and redirected to the appropriate dashboard.
  - **Actual result:** System successfully authenticated the user and displayed the appropriate dashboard.
  - **Status:** Pass
- **TC-002: Invalid Login**
  - **Expected result:** System denies access and displays an error message.
  - **Actual result:** System rejected invalid login credentials and displayed an error message.
  - **Status:** Pass
- **TC-003: Role-Based Access**
  - **Expected result:** Teachers and students can only access features assigned to their roles.
  - **Actual result:** System correctly restricted access according to user roles.
  - **Status:** Pass
- **TC-004: Create Learning Activity**
  - **Expected result:** Teacher can create and publish a learning activity.
  - **Actual result:** System successfully saved and displayed the created activity.
  - **Status:** Pass
- **TC-005: Edit Learning Activity**
  - **Expected result:** Teacher can modify an existing activity.
  - **Actual result:** System successfully saved the changes to the activity.
  - **Status:** Pass
- **TC-006: Delete Learning Activity**
  - **Expected result:** Teacher can delete an existing activity.
  - **Actual result:** System successfully deleted the selected activity.
  - **Status:** Pass
- **TC-007: View Assigned Tasks**
  - **Expected result:** Students can view their assigned activities and deadlines.
  - **Actual result:** System successfully displayed the assigned activities and their details.
  - **Status:** Pass
- **TC-008: Submit Student Activity**
  - **Expected result:** Students can upload and submit their completed work.
  - **Actual result:** System successfully accepted and recorded the submitted activity.
  - **Status:** Pass
- **TC-009: Submission Validation**
  - **Expected result:** System prevents incomplete submissions.
  - **Actual result:** System successfully validated the submission and prevented incomplete submissions.
  - **Status:** Pass
- **TC-010: Monitor Submission Status**
  - **Expected result:** Students can view their submission statuses.
  - **Actual result:** System successfully displayed the correct submission statuses.
  - **Status:** Pass
- **TC-011: View Student Submissions**
  - **Expected result:** Teachers can view student submissions.
  - **Actual result:** System successfully displayed the students' submitted files and statuses.
  - **Status:** Pass
- **TC-012: Provide Feedback**
  - **Expected result:** Teachers can provide feedback on submitted activities.
  - **Actual result:** System successfully saved the teacher's feedback.
  - **Status:** Pass
- **TC-013: View Teacher Feedback**
  - **Expected result:** Students can view feedback from their teachers.
  - **Actual result:** System successfully displayed the feedback to the corresponding students.
  - **Status:** Pass
- **TC-014: Update Submission Status**
  - **Expected result:** Teachers can update submission statuses.
  - **Actual result:** System successfully updated the submission status.
  - **Status:** Pass
- **TC-015: Logout**
  - **Expected result:** Users can securely end their sessions.
  - **Actual result:** System successfully ended the user's session and returned to the login page.
  - **Status:** Pass

## 3. Testing Summary

- **Passed:** 15
- **Failed:** 0
- **Pending:** 0
- **Total test cases:** 15

## 4. Conclusion

- All 15 test cases passed successfully.
- The system performed as expected in handling:
  - User authentication
  - Role-based access
  - Classroom activity management
  - Student submissions
  - Submission status monitoring
  - Teacher feedback
- The results indicate that the system's primary functionalities are working properly and that it meets the intended objectives of providing an organized and user-friendly platform for managing classroom activities and student submissions.
