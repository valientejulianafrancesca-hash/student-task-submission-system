document.addEventListener("DOMContentLoaded", async () => {
  const rows = document.getElementById("submissionRows");
  if (rows) {
    try {
      const { submissions } = await api("/api/submissions/teacher");
      document.getElementById("submissionCount").textContent = submissions.length;
      document.getElementById("pendingCount").textContent = submissions.filter(s => s.status !== "Reviewed").length;
      rows.innerHTML = submissions.length ? submissions.map(item => `
        <tr><td>${escapeHTML(item.taskTitle)}</td><td>${escapeHTML(item.studentId)}</td>
        <td>${formatDate(item.submittedAt)}</td><td><span class="status ${String(item.status).toLowerCase()}">${escapeHTML(item.status)}</span></td>
        <td><a class="text-link" href="/pages/submission-view.html?id=${item.id}">Review</a></td></tr>`).join("")
        : '<tr><td colspan="5" class="empty-state">No submissions yet.</td></tr>';
    } catch (error) { rows.innerHTML = `<tr><td colspan="5">${escapeHTML(error.message)}</td></tr>`; }
  }

  const feedbackList = document.getElementById("feedbackList");
  if (feedbackList) {
    try {
      const { submissions } = await api("/api/feedback/student");
      const reviewed = submissions.filter(item => item.feedback);
      feedbackList.innerHTML = reviewed.length ? reviewed.map(item => `
        <article class="feedback-card"><strong>${escapeHTML(item.taskTitle)}</strong>
        <p>${escapeHTML(item.feedback)}</p><span class="muted">Reviewed ${formatDate(item.reviewedAt)}</span></article>`).join("")
        : '<p class="empty-state">No feedback available yet.</p>';
    } catch (error) { feedbackList.textContent = error.message; }
  }

  const details = document.getElementById("submissionDetails");
  if (details) {
    const id = new URLSearchParams(location.search).get("id");
    try {
      const { submissions } = await api("/api/submissions/teacher");
      const item = submissions.find(s => Number(s.id) === Number(id));
      if (!item) { details.textContent = "Submission not found."; return; }
      details.innerHTML = `<p class="eyebrow">STUDENT SUBMISSION</p><h2>${escapeHTML(item.taskTitle)}</h2>
        <p class="muted">Student ID: ${escapeHTML(item.studentId)} · Submitted ${formatDate(item.submittedAt)}</p>
        <div class="submission-content">${escapeHTML(item.submissionText || "No written response provided.")}</div>
        ${item.fileName ? `<p><a class="text-link" href="/api/submissions/${item.id}/file">Download attached file: ${escapeHTML(item.originalFileName)}</a></p>` : ""}
        <form id="feedbackForm"><label>Teacher feedback</label><textarea name="feedback" rows="5" required placeholder="Write feedback for the student...">${escapeHTML(item.feedback)}</textarea>
        <p id="feedbackMessage" class="form-message"></p><button class="button primary" type="submit">Save feedback</button></form>`;
      details.querySelector("#feedbackForm").addEventListener("submit", async event => {
        event.preventDefault();
        const feedback = new FormData(event.target).get("feedback");
        const message = details.querySelector("#feedbackMessage");
        try {
          await api(`/api/feedback/${item.id}`, {
            method: "PUT", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ feedback })
          });
          message.textContent = "Feedback saved successfully.";
          message.classList.add("success-text");
        } catch (error) { message.textContent = error.message; }
      });
    } catch (error) { details.textContent = error.message; }
  }
});
