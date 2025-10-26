const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filter = document.getElementById("filter");
const prioritySelect = document.getElementById("prioritySelect");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Render all tasks
function renderTasks() {
  taskList.innerHTML = "";

  const filtered = tasks.filter((task) => {
    if (filter.value === "all") return true;
    if (filter.value === "completed") return task.completed;
    if (filter.value === "uncompleted") return !task.completed;
    return task.priority === filter.value;
  });

  filtered.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task ${task.priority} ${task.completed ? "completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(index));

    const span = document.createElement("span");
    span.className = "text";
    span.textContent = task.text;

    const delBtn = document.createElement("button");
    delBtn.innerHTML = "🗑️";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", () => deleteTask(index));

    li.append(checkbox, span, delBtn);
    taskList.appendChild(li);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  const priority = prioritySelect.value;

  if (text === "") return;

  tasks.push({ text, completed: false, priority });
  taskInput.value = "";
  saveAndRender();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveAndRender();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveAndRender();
}

function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

addBtn.addEventListener("click", addTask);
filter.addEventListener("change", renderTasks);
window.addEventListener("load", renderTasks);