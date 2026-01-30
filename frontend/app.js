const state = {
  baseUrl: "http://localhost:8000",
  lastUserQuery: { userId: 1, status: "all" }
};

const els = {
  baseUrl: document.getElementById("baseUrl"),
  checkHealth: document.getElementById("checkHealth"),
  healthBadge: document.getElementById("healthBadge"),
  userId: document.getElementById("userId"),
  status: document.getElementById("status"),
  loadTasks: document.getElementById("loadTasks"),
  userTasks: document.getElementById("userTasks"),
  noticeFile: document.getElementById("noticeFile"),
  uploadNotice: document.getElementById("uploadNotice"),
  noticeResult: document.getElementById("noticeResult"),
  adminUserId: document.getElementById("adminUserId"),
  adminLoadTasks: document.getElementById("adminLoadTasks"),
  adminTasks: document.getElementById("adminTasks")
};

function apiUrl(path) {
  return `${state.baseUrl}${path}`;
}

async function request(path, options) {
  const res = await fetch(apiUrl(path), options);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return res.json();
  }
  return res.text();
}

function setHealth(stateText, type) {
  els.healthBadge.textContent = stateText;
  els.healthBadge.className = `badge ${type}`;
}

async function checkHealth() {
  setHealth("Checking…", "warn");
  try {
    const data = await request("/api/v1/health");
    setHealth(`API OK · ${data.status}`, "ok");
  } catch (err) {
    setHealth("API Unreachable", "err");
  }
}

function showLoading(container) {
  container.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const skeleton = document.createElement("div");
    skeleton.className = "card skeleton loading";
    container.appendChild(skeleton);
  }
}

function renderTasks(container, payload, allowComplete = false) {
  container.innerHTML = "";
  if (!payload || payload.total_tasks === 0) {
    container.innerHTML = "<div class='card'>No tasks found.</div>";
    return;
  }
  payload.tasks.forEach((task, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.animationDelay = `${index * 0.05}s`;
    const due = task.deadline ? new Date(task.deadline).toLocaleDateString() : "N/A";
    card.innerHTML = `
      <strong>${task.description}</strong>
      <div class="meta">Priority: ${task.priority} · Status: ${task.status}</div>
      <div class="meta">Due: ${due} · Task ID: ${task.task_id}</div>
    `;
    if (allowComplete && task.status !== "completed") {
      const btn = document.createElement("button");
      btn.className = "btn ghost";
      btn.textContent = "Mark Complete";
      btn.onclick = async () => {
        try {
          await request("/api/v1/tasks/complete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ task_id: task.task_id })
          });
          await loadUserTasks();
        } catch (err) {
          alert(`Failed to complete: ${err.message}`);
        }
      };
      card.appendChild(btn);
    }
    container.appendChild(card);
  });
}

async function loadUserTasks() {
  const userId = Number(els.userId.value || 1);
  const status = els.status.value;
  state.lastUserQuery = { userId, status };
  showLoading(els.userTasks);
  try {
    const data = await request(`/api/v1/tasks/user/${userId}?status=${status}`);
    renderTasks(els.userTasks, data, true);
  } catch (err) {
    els.userTasks.innerHTML = `<div class='card'>Error: ${err.message}</div>`;
  }
}

async function loadAdminTasks() {
  const userId = Number(els.adminUserId.value || 1);
  showLoading(els.adminTasks);
  try {
    const data = await request(`/api/v1/tasks/user/${userId}?status=all`);
    renderTasks(els.adminTasks, data, false);
  } catch (err) {
    els.adminTasks.innerHTML = `<div class='card'>Error: ${err.message}</div>`;
  }
}

async function uploadNotice() {
  if (!els.noticeFile.files.length) {
    alert("Please choose a PDF file.");
    return;
  }
  const formData = new FormData();
  formData.append("pdf_file", els.noticeFile.files[0]);
  els.noticeResult.innerHTML = "<div class='card skeleton loading'>Processing PDF...</div>";
  try {
    const data = await request("/api/v1/notice/upload", {
      method: "POST",
      body: formData
    });
    const tasks = data.tasks.map(t => `<li>${t.task} · ${t.owner} · ${t.priority} · ${t.deadline}</li>`).join("");
    els.noticeResult.innerHTML = `
      <div class='card'>
        <strong>Notice #${data.notice_id}</strong>
        <div class='meta'>Tasks created: ${data.tasks_created}</div>
        <div class='meta'>Summary: ${data.summary.join("; ")}</div>
        <ul>${tasks}</ul>
      </div>
    `;
  } catch (err) {
    els.noticeResult.innerHTML = `<div class='card'>Error: ${err.message}</div>`;
  }
}

function initTabs() {
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      document.querySelectorAll(".tab-content").forEach(panel => panel.classList.remove("active"));
      document.getElementById(tab.dataset.tab).classList.add("active");
    });
  });
}

els.baseUrl.addEventListener("change", () => {
  state.baseUrl = els.baseUrl.value.trim() || state.baseUrl;
  checkHealth();
});

els.checkHealth.addEventListener("click", checkHealth);
els.loadTasks.addEventListener("click", loadUserTasks);
els.adminLoadTasks.addEventListener("click", loadAdminTasks);
els.uploadNotice.addEventListener("click", uploadNotice);

initTabs();
checkHealth();
loadUserTasks();
