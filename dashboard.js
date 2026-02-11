let loggedUser = null;

if (!valid) return alert("Invalid credentials");

loggedUser = username;
localStorage.setItem("loggedUser", username);
showDashboard();

function handleLogout() {
  localStorage.removeItem("loggedUser");
  loggedUser = null;
  document.getElementById("dashboardSection").classList.add("hidden");
  document.getElementById("accessSection").classList.remove("hidden");
}

function showDashboard() {
  document.getElementById("accessSection").classList.add("hidden");
  document.getElementById("dashboardSection").classList.remove("hidden");
  loadItems();
}

function addItem() {
  const text = document.getElementById("itemInput").value.trim();
  if (!text) return;

  let items = JSON.parse(localStorage.getItem(loggedUser + "_items")) || [];
  items.push({ id: Date.now(), text });
  localStorage.setItem(loggedUser + "_items", JSON.stringify(items));

  document.getElementById("itemInput").value = "";
  loadItems();
}

function loadItems() {
  const list = document.getElementById("itemList");
  list.innerHTML = "";

  let items = JSON.parse(localStorage.getItem(loggedUser + "_items")) || [];

  items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
${item.text}
<div>
<button onclick="editItem(${item.id})">Edit</button>
<button onclick="deleteItem(${item.id})">Delete</button>
</div>
`;
    list.appendChild(li);
  });
}

function deleteItem(id) {
  let items = JSON.parse(localStorage.getItem(loggedUser + "_items")) || [];
  items = items.filter((item) => item.id !== id);
  localStorage.setItem(loggedUser + "_items", JSON.stringify(items));
  loadItems();
}

function editItem(id) {
  let items = JSON.parse(localStorage.getItem(loggedUser + "_items")) || [];
  const item = items.find((i) => i.id === id);
  const updated = prompt("Edit task:", item.text);

  if (updated) {
    item.text = updated;
    localStorage.setItem(loggedUser + "_items", JSON.stringify(items));
    loadItems();
  }
}

window.onload = function () {
  const saved = localStorage.getItem("loggedUser");
  if (saved) {
    loggedUser = saved;
    showDashboard();
  }
};
