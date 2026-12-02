document.addEventListener("DOMContentLoaded", async () => {
  const teacherList = document.getElementById("taskList");
  const studentList = document.getElementById("studentTaskList");

  if (teacherList) {
    try {
      const { tasks } = await api("/api/tasks");
      document.getElementById("taskCount").textContent = tasks.length;
      teacherList.innerHTML = tasks.length ? tasks.map(task => `
        <article class="task-card">
          <div class="task-card-main"><h3>${escapeHTML(task.title)}</h3>
            <p>${escapeHTML(task.description)}</p><span class="muted">Due ${formatDate(task.deadline)}</span></div>
          <div class="task-card-actions">
            <button class="button outline small-button" data-edit="${task.id}">Edit</button>
            <button class="button danger small-button" data-delete="${task.id}">Delete</button>
          </div>
        </article>`).join("") : '<p class="empty-state">No activities yet. Create your first activity.</p>';

      teacherList.querySelectorAll("[data-edit]").forEach(button => button.addEventListener("click", () => {
        location.href = `/pages/task-form.html?id=${button.dataset.edit}`;
      }));
      teacherList.querySelectorAll("[data-delete]").forEach(button => button.addEventListener("click", async () => {
        if (!confirm("Delete this activity and its submissions?")) return;
        try { await api(`/api/tasks/${button.dataset.delete}`, { method: "DELETE" }); location.reload(); }
        catch (error) { alert(error.message); }
      }));
    } catch (error) { teacherList.textContent = error.message; }
  }

  if (studentList) {
    try {
      const { tasks } = await api("/api/submissions/student/tasks");
      document.getElementById("taskCount").textContent = tasks.length;
      document.getElementById("submittedCount").textContent = tasks.filter(t => t.status === "Submitted").length;
      document.getElementById("pendingCount").textContent = tasks.filter(t => t.status === "Pending").length;
      studentList.innerHTML = tasks.length ? tasks.map(task => `
        <article class="task-card">
          <div class="task-card-main"><h3>${escapeHTML(task.title)}</h3><p>${escapeHTML(task.description)}</p>
            <span class="muted">Due ${formatDate(task.deadline)}</span></div>
          <div class="task-card-actions"><span class="status ${String(task.status).toLowerCase()}">${escapeHTML(task.status)}</span>
            ${task.submission ? '<span class="muted">Work submitted</span>' : `<button class="button primary small-button" data-submit="${task.id}">Submit work</button>`}
          </div>
        </article>`).join("") : '<p class="empty-state">There are no assigned activities yet.</p>';

      studentList.querySelectorAll("[data-submit]").forEach(button => button.addEventListener("click", () => {
        const task = tasks.find(item => Number(item.id) === Number(button.dataset.submit));
        showSubmissionForm(task);
      }));
    } catch (error) { studentList.textContent = error.message; }
  }

  const taskForm = document.getElementById("taskForm");
  if (taskForm) {
    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    if (id) {
      const { tasks } = await api("/api/tasks");
      const task = tasks.find(item => Number(item.id) === Number(id));
      if (task) {
        taskForm.title.value = task.title;
        taskForm.description.value = task.description;
        taskForm.deadline.value = task.deadline;
        document.getElementById("formTitle").textContent = "Edit activity";
      }
    }
    taskForm.addEventListener("submit", async event => {
      event.preventDefault();
      const message = document.getElementById("message");
      const body = Object.fromEntries(new FormData(taskForm).entries());
      try {
        await api(id ? `/api/tasks/${id}` : "/api/tasks", {
          method: id ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });
        location.href = "/pages/teacher-dashboard.html";
      } catch (error) { message.textContent = error.message; }
    });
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
      <label>Attach a file (optional, max 10 MB)</label><input type="file" name="file">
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
    } catch (error) { message.textContent = error.message; }
  });
}
