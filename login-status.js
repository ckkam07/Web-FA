// login-status.js
// if the user is logged in, change the "Login / Register" button to "Logout"

document.addEventListener("DOMContentLoaded", function () {
  const email = localStorage.getItem("scarLoggedIn");
  const loginBtn = document.querySelector(".login-btn");

  // not logged in
  if (email == null || loginBtn == null) {
    return;
  }

  loginBtn.textContent = "Logout";
  loginBtn.href = "home.html";

  // remove the saved email, then the link goes to home.html
  loginBtn.addEventListener("click", function () {
    localStorage.removeItem("scarLoggedIn");
    localStorage.removeItem("scarMemberName");
    alert("You have logged out.");
  });
});
