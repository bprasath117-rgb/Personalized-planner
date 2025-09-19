// script.js

// Save task to localStorage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Get all tasks
function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

// Render tasks in status.html
function renderTasks() {
  const container = document.getElementById("taskList");
  if (!container) return;

  container.innerHTML = "";
  let tasks = getTasks();

  tasks.forEach((task, index) => {
    let div = document.createElement("div");
    div.className = "task-card";

    div.innerHTML = `
      <h3 class="${task.status === 'Completed' ? 'completed' : ''}">${task.title}</h3>
      <p>${task.desc}</p>
      <small>Due: ${task.date}</small><br>
      <b>Status:</b> ${task.status}
      <div style="margin-top:10px;">
        <button onclick="markCompleted(${index})">Mark Completed</button>
        <button onclick="deleteTask(${index})" style="background:#c62828">Delete</button>
      </div>
    `;
    container.appendChild(div);
  });
}

// Mark task completed
function markCompleted(index) {
  let tasks = getTasks();
  tasks[index].status = "Completed";
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Delete task
function deleteTask(index) {
  let tasks = getTasks();
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Render analytics
function renderAnalytics() {
  const totalEl = document.getElementById("totalTasks");
  const compEl = document.getElementById("completedTasks");
  const pendEl = document.getElementById("pendingTasks");
  const progressEl = document.getElementById("progress");

  if (!totalEl) return;

  let tasks = getTasks();
  let total = tasks.length;
  let completed = tasks.filter(t => t.status === "Completed").length;
  let pending = total - completed;

  totalEl.innerText = total;
  compEl.innerText = completed;
  pendEl.innerText = pending;

  let percent = total ? Math.round((completed / total) * 100) : 0;
  progressEl.style.width = percent + "%";
}
