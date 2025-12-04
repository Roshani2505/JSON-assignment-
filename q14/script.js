// Select DOM elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");
const taskList = document.getElementById("taskList");

// Retrieve tasks from localStorage OR create empty array if none exists
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ---------------------------
// Save tasks to localStorage
// ---------------------------
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ---------------------------
// Render tasks on screen
// ---------------------------
function renderTasks(filterText = "") {
    taskList.innerHTML = ""; // clear existing list

    tasks
        .filter(task => task.text.toLowerCase().includes(filterText.toLowerCase()))
        .forEach(task => {
            const li = document.createElement("li");

            // Apply completed class
            if (task.completed) {
                li.classList.add("completed");
            }

            // Task text
            const span = document.createElement("span");
            span.textContent = task.text;

            // Toggle complete on click
            span.addEventListener("click", function () {
                task.completed = !task.completed;
                saveTasks();
                renderTasks(searchInput.value);
            });

            // Delete button
            const delBtn = document.createElement("button");
            delBtn.textContent = "Delete";
            delBtn.addEventListener("click", function () {
                tasks = tasks.filter(t => t.id !== task.id); // remove task
                saveTasks();
                renderTasks(searchInput.value);
            });

            li.append(span, delBtn);
            taskList.appendChild(li);
        });
}

// ---------------------------
// Add Task
// ---------------------------
addBtn.addEventListener("click", function () {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Task cannot be empty!");
        return;
    }

    const newTask = {
        id: Date.now(),      // unique ID
        text: text,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks(searchInput.value);
    taskInput.value = ""; // clear input
});

// ---------------------------
// Search Tasks (real-time)
// ---------------------------
searchInput.addEventListener("input", function () {
    renderTasks(searchInput.value);
});

// ---------------------------
// Render tasks on first load
// ---------------------------
renderTasks();
