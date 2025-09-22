const form = document.getElementById("studyForm");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const subject = document.getElementById("subject").value;
  const topic = document.getElementById("topic").value;
  const deadline = document.getElementById("deadline").value;

  const task = {
    subject,
    topic,
    deadline,
    completed: false
  };

  addTaskToDOM(task);
  saveTask(task);

  form.reset();
});

function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span>${task.subject} - ${task.topic} (📅 ${task.deadline})</span>
    <button class="doneBtn">✔</button>
  `;

  if (task.completed) {
    li.classList.add("completed");
  }

  // Mark complete
  li.querySelector(".doneBtn").addEventListener("click", () => {
    li.classList.toggle("completed");
    task.completed = !task.completed;
    updateTask(task);
  });

  taskList.appendChild(li);
}

// Save to localStorage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(addTaskToDOM);
}

// Update task completion in localStorage
function updateTask(updatedTask) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(task => 
    task.subject === updatedTask.subject &&
    task.topic === updatedTask.topic &&
    task.deadline === updatedTask.deadline
      ? updatedTask
      : task
  );
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
