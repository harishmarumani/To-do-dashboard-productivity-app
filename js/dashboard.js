function checkUser() {
  const user = localStorage.getItem("activeUser");
  if (!user) {
    window.location.href = "auth.html";
  } else {
    loadTasks();
  }
}

function logout() {
  localStorage.removeItem("activeUser");
  window.location.href = "index.html";
}

function addTask() {
  const user = localStorage.getItem("activeUser");
  const text = document.getElementById("taskInput").value;
  if (!text) return;

  let tasks = JSON.parse(localStorage.getItem(user + "_tasks")) || [];
  tasks.push({ id: Date.now(), text });
  localStorage.setItem(user + "_tasks", JSON.stringify(tasks));

  document.getElementById("taskInput").value = "";
  loadTasks();
}

function loadTasks() {
  const user = localStorage.getItem("activeUser");
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let tasks = JSON.parse(localStorage.getItem(user + "_tasks")) || [];

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.innerHTML = `
${task.text}
<div>
<button onclick="editTask(${task.id})">Edit</button>
<button onclick="deleteTask(${task.id})">Delete</button>
</div>
`;
    list.appendChild(li);
  });
}

function deleteTask(id) {
  const user = localStorage.getItem("activeUser");
  let tasks = JSON.parse(localStorage.getItem(user + "_tasks")) || [];
  tasks = tasks.filter((t) => t.id !== id);
  localStorage.setItem(user + "_tasks", JSON.stringify(tasks));
  loadTasks();
}

function editTask(id) {
  const user = localStorage.getItem("activeUser");
  let tasks = JSON.parse(localStorage.getItem(user + "_tasks")) || [];
  const task = tasks.find((t) => t.id === id);
  const updated = prompt("Edit task:", task.text);

  if (updated) {
    task.text = updated;
    localStorage.setItem(user + "_tasks", JSON.stringify(tasks));
    loadTasks();
  }
}
