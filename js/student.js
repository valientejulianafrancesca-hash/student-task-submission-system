// Student: view assigned tasks and submit work
document.addEventListener("DOMContentLoaded", async () => {
  const studentList = document.getElementById("studentTaskList");
  if (!studentList) return;

  try {
    const { tasks } = await api("/api/submissions/student/tasks");
    document.getElementById("taskCount").textContent = tasks.length;
    document.getElementById("submittedCount").textContent = tasks.filter(t => t.submission).length;
    document.getElementById("pendingCount").textContent = tasks.filter(t => !t.submission).length;

    studentList.innerHTML = tasks.length ? tasks.map(task => `
      <article class="task-card">
        <div class="task-card-main">
          <h3>${escapeHTML(task.title)}</h3>
          <p>${escapeHTML(task.description)}</p>
          <span class="muted">Due ${formatDate(task.deadline)}</span>
        </div>
        <div class="task-card-actions">
          <span class="status ${String(task.status).toLowerCase()}">${escapeHTML(task.status)}</span>
          ${task.submission
            ? '<span class="muted">Work submitted</span>'
            : `<button class="button primary small-button" data-submit="${task.id}">Submit work</button>`}
        </div>
      </article>`).join("")
      : '<p class="empty-state">There are no assigned activities yet.</p>';

    studentList.querySelectorAll("[data-submit]").forEach(button =>
      button.addEventListener("click", () => {
        const task = tasks.find(item => Number(item.id) === Number(button.dataset.submit));
        showSubmissionForm(task);
      })
    );
  } catch (error) {
    studentList.textContent = error.message;
  }
});

function showSubmissionForm(task) {
  const modal = document.createElement("div");
  modal.className = "modal-backdrop";
  modal.innerHTML = `<div class="modal panel">
    <button class="modal-close" type="button" aria-label="Close">×</button>
    <p class="eyebrow">SUBMIT ACTIVITY</p><h2>${escapeHTML(task.title)}</h2>
    <p class="muted">${escapeHTML(task.description)}</p>
    <form id="submissionForm">
      <label>Your answer / submission details</label>
      <textarea name="submissionText" rows="5" placeholder="Type your answer here..."></textarea>
      <label>Attach a file (optional, max 10 MB)</label>
      <input type="file" name="file">
      <p id="submitMessage" class="form-message"></p>
      <button class="button primary" type="submit">Submit work</button>
    </form></div>`;
  document.body.appendChild(modal);

  modal.querySelector(".modal-close").onclick = () => modal.remove();
  modal.addEventListener("click", event => { if (event.target === modal) modal.remove(); });

  modal.querySelector("#submissionForm").addEventListener("submit", async event => {
    event.preventDefault();
    const message = modal.querySelector("#submitMessage");
    try {
      await api(`/api/submissions/${task.id}`, { method: "POST", body: new FormData(event.target) });
      location.reload();
    } catch (error) {
      message.textContent = error.message;
    }
  });
}
