const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const priorityInput = document.getElementById("priorityInput");
const dueDateInput = document.getElementById("dueDateInput");
const taskList = document.getElementById("taskList");
const taskStats = document.getElementById("taskStats");
const emptyMessage = document.getElementById("emptyMessage");
const dateTime = document.getElementById("dateTime");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function updateDateTime() {
  const now = new Date();
  dateTime.textContent = now.toLocaleString();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  taskStats.textContent = `Total: ${total} | Completed: ${completed} | Pending: ${pending}`;
  emptyMessage.style.display = total === 0 ? "block" : "none";
}

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks;
  if (currentFilter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed);
  } else if (currentFilter === "pending") {
    filteredTasks = tasks.filter((task) => !task.completed);
  }

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.add(task.priority.toLowerCase());
    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <div class="task-row">
        <div class="task-info">
          <div class="task-title">${task.text}</div>
          <div class="task-details">
            <span>Category: ${task.category}</span>
            <span>Priority: ${task.priority}</span>
            <span>Due: ${task.dueDate || "No date"}</span>
          </div>
        </div>
        <div class="task-actions">
          <button class="complete-btn" onclick="toggleComplete(${index})">
            ${task.completed ? "Undo" : "Complete"}
          </button>
          <button class="edit-btn" onclick="editTask(${index})">Edit</button>
          <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
        </div>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateStats();
}

function addTask() {
  const text = taskInput.value.trim();
  const category = categoryInput.value;
  const priority = priorityInput.value;
  const dueDate = dueDateInput.value;

  if (text === "") {
    alert("Please enter a task, Vedika!");
    return;
  }

  const newTask = {
    text,
    category,
    priority,
    dueDate,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  taskInput.value = "";
  dueDateInput.value = "";
}

function toggleComplete(index) {
  const filteredTasks = getFilteredTasks();
  const taskToToggle = filteredTasks[index];
  const realIndex = tasks.findIndex(
    (task) =>
      task.text === taskToToggle.text &&
      task.category === taskToToggle.category &&
      task.priority === taskToToggle.priority &&
      task.dueDate === taskToToggle.dueDate &&
      task.completed === taskToToggle.completed
  );

  tasks[realIndex].completed = !tasks[realIndex].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  const filteredTasks = getFilteredTasks();
  const taskToDelete = filteredTasks[index];
  const realIndex = tasks.findIndex(
    (task) =>
      task.text === taskToDelete.text &&
      task.category === taskToDelete.category &&
      task.priority === taskToDelete.priority &&
      task.dueDate === taskToDelete.dueDate &&
      task.completed === taskToDelete.completed
  );

  tasks.splice(realIndex, 1);
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const filteredTasks = getFilteredTasks();
  const taskToEdit = filteredTasks[index];
  const newText = prompt("Edit your task:", taskToEdit.text);

  if (newText !== null && newText.trim() !== "") {
    const realIndex = tasks.findIndex(
      (task) =>
        task.text === taskToEdit.text &&
        task.category === taskToEdit.category &&
        task.priority === taskToEdit.priority &&
        task.dueDate === taskToEdit.dueDate &&
        task.completed === taskToEdit.completed
    );

    tasks[realIndex].text = newText.trim();
    saveTasks();
    renderTasks();
  }
}

function clearAllTasks() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    saveTasks();
    renderTasks();
  }
}

function filterTasks(filterType) {
  currentFilter = filterType;
  renderTasks();
}

function getFilteredTasks() {
  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  } else if (currentFilter === "pending") {
    return tasks.filter((task) => !task.completed);
  }
  return tasks;
}

taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

updateDateTime();
setInterval(updateDateTime, 1000);
renderTasks();
