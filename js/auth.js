function signup() {
  const username = document.getElementById("signupUser").value;
  const password = document.getElementById("signupPass").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find((u) => u.username === username)) {
    alert("User already exists");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful");
}

function login() {
  const username = document.getElementById("loginUser").value;
  const password = document.getElementById("loginPass").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const valid = users.find(
    (u) => u.username === username && u.password === password,
  );

  if (!valid) {
    alert("Invalid credentials");
    return;
  }

  localStorage.setItem("activeUser", username);
  window.location.href = "app.html";
}
