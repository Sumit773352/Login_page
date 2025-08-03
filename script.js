// Register user
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("registerUsername").value.trim();
      const password = document.getElementById("registerPassword").value;

      if (localStorage.getItem(username)) {
        alert("Username already exists!");
        return;
      }

      localStorage.setItem(username, password);
      document.getElementById("registerMessage").innerText = "Registered successfully!";
      registerForm.reset();
    });
  }

  // Login user
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("loginUsername").value.trim();
      const password = document.getElementById("loginPassword").value;

      const storedPassword = localStorage.getItem(username);
      if (storedPassword && storedPassword === password) {
        localStorage.setItem("loggedInUser", username);
        window.location.href = "secure.html";
      } else {
        document.getElementById("loginError").innerText = "Invalid username or password.";
      }
    });
  }
});
