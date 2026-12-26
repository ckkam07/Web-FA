// auth.js
// Register, login and reset password for login.html,
// and the details on login-success.html and register-success.html.

// all the code is inside DOMContentLoaded so the variable names
// here do not clash with the other js files on the page
document.addEventListener("DOMContentLoaded", function () {

  // GSAP is used for the animations, check that it loaded
  const hasGsap = typeof gsap !== "undefined";


  // ---------- popup message (toast) ----------
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    // hide it again after 3.5 seconds
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 3500);
  }


  // ---------- accounts (saved in localStorage) ----------
  // test account that always works: member@scar.com / Scar1234
  const testAccount = {
    name: "SCAR Member",
    email: "member@scar.com",
    phone: "",
    password: "Scar1234"
  };

  // get the saved accounts, or an empty list if there are none
  function getSavedAccounts() {
    return JSON.parse(localStorage.getItem("scarAccounts")) || [];
  }

  function saveAccount(account) {
    const saved = getSavedAccounts();
    saved.push(account);
    localStorage.setItem("scarAccounts", JSON.stringify(saved));
  }

  // find an account by email (not case sensitive), returns null if not found
  function findAccount(email) {
    const accounts = [testAccount].concat(getSavedAccounts());

    for (let i = 0; i < accounts.length; i++) {
      if (accounts[i].email.toLowerCase() === email.toLowerCase()) {
        return accounts[i];
      }
    }
    return null;
  }


  // ---------- red border on a wrong input ----------
  function showError(input) {
    input.classList.add("error");
    input.focus();
  }

  // remove the red border when the user types again
  document.querySelectorAll("input").forEach(function (input) {
    input.addEventListener("input", function () {
      input.classList.remove("error");
    });
  });


  // ---------- login.html: car animation in the banner ----------
  if (document.querySelector(".car-box") && hasGsap) {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".banner-glow", { opacity: 0, scale: 0.75, duration: 1.1 })
      // car slides in from the right
      .from(".car-box", { opacity: 0, x: 90, scale: 0.8, duration: 1.1 }, "-=0.85")
      // headlights flash: brighter and back, a few times
      .to(".car-img", { filter: "brightness(1.85) contrast(1.4)", duration: 0.12, repeat: 3, yoyo: true }, "-=0.45")
      .from(".car-line", { opacity: 0, scaleX: 0.2, duration: 0.7 }, "-=0.2")
      .from(".banner-text", { opacity: 0, y: 18, duration: 0.65 }, "-=0.7")
      // the three form boxes come up one by one
      .from(".card", { opacity: 0, y: 24, duration: 0.55, stagger: 0.14 }, "-=0.45");
  }


  // ---------- password rules (register form) ----------
  const regPassword = document.getElementById("regPassword");

  // check the 3 rules, gives true or false for each one
  function checkPassword(password) {
    return {
      length: password.length >= 8,
      upper: /[A-Z]/.test(password),
      number: /[0-9]/.test(password)
    };
  }

  if (regPassword) {
    // check every time the user types
    regPassword.addEventListener("input", function () {
      const result = checkPassword(regPassword.value);
      const rules = document.querySelectorAll("#pwRules li");

      rules.forEach(function (li) {
        const mark = li.querySelector(".rule-mark");

        // data-rule on the <li> is "length", "upper" or "number"
        if (result[li.dataset.rule]) {
          li.classList.add("ok");
          mark.textContent = "✓";
        } else {
          li.classList.remove("ok");
          mark.textContent = "○";
        }
      });
    });
  }


  // ---------- register form ----------
  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault(); // stop the page from reloading

      const name = document.getElementById("regName").value.trim();
      const emailInput = document.getElementById("regEmail");
      const email = emailInput.value.trim();
      const phone = document.getElementById("regPhone").value.trim();
      const password = regPassword.value;

      // email is already registered: copy it to the login form
      if (findAccount(email)) {
        showError(emailInput);
        document.getElementById("loginEmail").value = email;
        document.getElementById("loginPassword").focus();
        showToast("This email is already registered! Please log in on the right.");
        return;
      }

      // all 3 password rules must be correct
      const check = checkPassword(password);
      if (!check.length || !check.upper || !check.number) {
        showError(regPassword);
        showToast("Please meet all password requirements first.");
        return;
      }

      saveAccount({ name: name, email: email, phone: phone, password: password });

      // remember the name and email to show on register-success.html
      sessionStorage.setItem("scarRegisterName", name);
      sessionStorage.setItem("scarRegisterEmail", email);

      // log the new member in
      localStorage.setItem("scarLoggedIn", email);

      showToast("Account created! Redirecting...");
      setTimeout(function () {
        window.location.href = "register-success.html";
      }, 600);
    });
  }


  // ---------- login form ----------
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const emailInput = document.getElementById("loginEmail");
      const passwordInput = document.getElementById("loginPassword");
      const account = findAccount(emailInput.value.trim());

      if (account === null) {
        showError(emailInput);
        showToast("Account not found! Please create an account first.");
        return;
      }

      if (account.password !== passwordInput.value) {
        passwordInput.value = "";
        showError(passwordInput);
        showToast("Wrong password! Please try again.");
        return;
      }

      // save who is logged in
      localStorage.setItem("scarLoggedIn", account.email);

      showToast("Login successful! Redirecting...");
      setTimeout(function () {
        window.location.href = "login-success.html";
      }, 600);
    });
  }


  // ---------- reset password form ----------
  const resetForm = document.getElementById("resetForm");

  if (resetForm) {
    resetForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const emailInput = document.getElementById("resetEmail");
      const email = emailInput.value.trim();

      if (findAccount(email) === null) {
        showError(emailInput);
        showToast("Email not found! Please check or create an account.");
        return;
      }

      // no real email is sent, we only show a message
      emailInput.value = "";
      showToast("Password reset link has been sent to " + email + "!");
    });
  }


  // ---------- login-success.html: show who logged in ----------
  const userEmail = document.getElementById("userEmail");
  const loginEmail = localStorage.getItem("scarLoggedIn");

  if (userEmail && loginEmail) {
    userEmail.textContent = loginEmail;
  }


  // ---------- register-success.html: show the new member ----------
  const newUser = document.getElementById("newUser");
  const savedName = sessionStorage.getItem("scarRegisterName");
  const savedEmail = sessionStorage.getItem("scarRegisterEmail");

  if (newUser && savedName) {
    newUser.textContent = savedName + " (" + savedEmail + ")";
  }


  // ---------- success pages: box fades in ----------
  if (document.querySelector(".success-box") && hasGsap) {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".success-box", { opacity: 0, y: 24, duration: 0.65 })
      .from(".tick", { opacity: 0, scale: 0.5, duration: 0.45 }, "-=0.35");
  }

});
