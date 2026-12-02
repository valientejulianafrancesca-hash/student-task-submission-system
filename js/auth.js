document.addEventListener("DOMContentLoaded", async () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async event => {
      event.preventDefault();
      const message = document.getElementById("message");
      const form = new FormData(loginForm);
      try {
        const result = await api("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: form.get("email"), password: form.get("password") })
        });
        location.href = result.user.role === "Teacher"
          ? "/pages/teacher-dashboard.html" : "/pages/student-dashboard.html";
      } catch (error) { message.textContent = error.message; }
    });
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      await api("/api/auth/logout", { method: "POST" });
      location.href = "/pages/login.html";
    });
  }

  const nameElement = document.getElementById("userName");
  if (nameElement) {
    try {
      const result = await api("/api/auth/me");
      if (!result.user) return location.href = "/pages/login.html";
      nameElement.textContent = result.user.name;
      const isTeacherPage = location.pathname.includes("teacher") ||
        location.pathname.includes("task-form") || location.pathname.includes("submission-view");
      if (isTeacherPage && result.user.role !== "Teacher") location.href = "/pages/student-dashboard.html";
      if (location.pathname.includes("student-dashboard") && result.user.role !== "Student") location.href = "/pages/teacher-dashboard.html";
    } catch (_) { location.href = "/pages/login.html"; }
  }
});
