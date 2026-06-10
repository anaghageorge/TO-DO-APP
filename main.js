import Task from "./task.js";
import PriorityTask from "./priorityTask.js";

let taskList = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

const form = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("dueDate");
const listContainer = document.getElementById("taskList");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(taskList));
}

// ADD TASK
form.addEventListener("submit", (e) => {
    e.preventDefault();

    let task;

    if (dueDateInput.value) {
        task = new PriorityTask(
            titleInput.value,
            descInput.value,
            priorityInput.value,
            dueDateInput.value
        );
    } else {
        task = new Task(
            titleInput.value,
            descInput.value,
            "pending",
            priorityInput.value
        );
    }

    taskList.push(task);
    saveTasks();
    renderTasks();
    form.reset();
});

// COMPLETE
window.completeTask = function(id) {
    taskList.find(t => t.id === id).complete();
    saveTasks();
    renderTasks();
};

// DELETE
window.deleteTask = function(id) {
    taskList = taskList.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
};

// FILTER
window.filterTasks = function(type) {
    currentFilter = type;
    renderTasks();
};

// RENDER
function renderTasks() {
    listContainer.innerHTML = "";

    let filtered = taskList;

    if (currentFilter !== "all") {
        filtered = taskList.filter(t => t.status === currentFilter);
    }

    filtered.forEach(task => {
        const div = document.createElement("div");
        div.className = "task-card";

        if (task.status === "completed") {
            div.classList.add("completed");
        }

        div.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <p>⚡ Priority: ${task.priority}</p>
            ${task.dueDate ? `<p>📅 Due: ${new Date(task.dueDate).toDateString()}</p>` : ""}

            <div class="btn-group">
                <button class="complete" onclick="completeTask(${task.id})">✔ Done</button>
                <button class="delete" onclick="deleteTask(${task.id})">🗑 Delete</button>
            </div>
        `;

        listContainer.appendChild(div);
    });
}

renderTasks();