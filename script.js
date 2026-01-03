console.log("JS Loaded");

// Load tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Elements
const form = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const priorityInput = document.getElementById("priorityInput");
const taskList = document.getElementById("taskList");

// ADD TASK
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const task = {
      text: taskInput.value,
      date: dateInput.value,
      priority: priorityInput.value,
      completed: false
    };

    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    window.location.href = "tasks.html";
  });
}

// SHOW TASKS
if (taskList) {
  showTasks();
}

function showTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = "<li>No tasks found</li>";
    return;
  }

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = `${task.text} (${task.priority})`;

    if (task.completed) {
      span.classList.add("completed");
    }

    span.addEventListener("click", () => toggleTask(index));

    const btn = document.createElement("button");
    btn.textContent = "X";
    btn.onclick = () => deleteTask(index);

    li.appendChild(span);
    li.appendChild(btn);
    taskList.appendChild(li);
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  showTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  showTasks();
}
