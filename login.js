function showLogin() {
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("registerForm").classList.add("hidden");
}

function showRegister() {
  document.getElementById("registerForm").classList.remove("hidden");
  document.getElementById("loginForm").classList.add("hidden");
}


document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const userExists = users.find(user => user.email === email);

  if (userExists) {
    document.getElementById("registerMessage").innerText = "Email already exists!";
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  document.getElementById("registerMessage").innerText = "Registered Successfully!";
  document.getElementById("registerForm").reset();
});

document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const validUser = users.find(user => user.email === email && user.password === password);

  if (validUser) {
    document.getElementById("loginMessage").innerText = "Login Successful!";
    localStorage.setItem("currentUser", JSON.stringify(validUser));
    window.location.href = "index.html";   
  } else {
    document.getElementById("loginMessage").innerText = "Invalid email or password!";
  }
});
