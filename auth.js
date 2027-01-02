// auth.js
// Register, login and reset password for login.html,
// and the details on login-success.html and register-success.html.

// all the code is inside DOMContentLoaded so the variable names
// here do not clash with the other js files on the page
document.addEventListener("DOMContentLoaded", function () {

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


  // ---------- log in a member ----------
  function logIn(account) {
    localStorage.setItem("scarLoggedIn", account.email);
    localStorage.setItem("scarMemberName", account.name);
  }

  // go back to Book a Viewing if the user came from there,
  // if not, open the success page
  function openNextPage(successPage) {
    const nextPage = sessionStorage.getItem("scarNextPage") || successPage;
    sessionStorage.removeItem("scarNextPage");
    window.location.href = nextPage;
  }


  // ---------- red border on a wrong input ----------
  function showError(input) {
    input.classList.add("error");
    input.focus();
  }

  // remove the red border and the message when the user types again
  document.querySelectorAll("input").forEach(function (input) {
    input.addEventListener("input", function () {
      input.classList.remove("error");
      input.removeAttribute("aria-invalid");

      const errorText = document.getElementById(input.id + "Error");
      if (errorText) {
        errorText.textContent = "";
      }
    });
  });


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


  // ---------- register form (3 steps) ----------
  const registerForm = document.getElementById("registerForm");

  // get what the user typed in one input
  function getValue(id) {
    return document.getElementById(id).value.trim();
  }

  // show a message under the input, empty text = no error
  function setError(id, text) {
    const input = document.getElementById(id);
    document.getElementById(id + "Error").textContent = text;

    if (text === "") {
      input.classList.remove("error");
      input.removeAttribute("aria-invalid");
    } else {
      input.classList.add("error");
      input.setAttribute("aria-invalid", "true");
    }
  }

  // each function checks one step and gives back true if it is correct
  function checkStep1() {
    let nameError = "";
    let emailError = "";
    let phoneError = "";

    if (getValue("regName").length < 2) {
      nameError = "Please enter your name.";
    }

    // something @ something . something
    if (!/^\S+@\S+\.\S+$/.test(getValue("regEmail"))) {
      emailError = "Please enter a correct email, like name@email.com.";
    } else if (findAccount(getValue("regEmail"))) {
      emailError = "This email is already registered. Please log in.";
    }

    // take out spaces, - and +, then it must be 9 to 13 numbers
    const phone = getValue("regPhone").replaceAll(" ", "").replaceAll("-", "").replaceAll("+", "");
    if (!/^[0-9]{9,13}$/.test(phone)) {
      phoneError = "Please enter a correct phone number, like 012-345 6789.";
    }

    setError("regName", nameError);
    setError("regEmail", emailError);
    setError("regPhone", phoneError);
    return nameError === "" && emailError === "" && phoneError === "";
  }

  function checkStep2() {
    const password = regPassword.value;
    const password2 = document.getElementById("regPassword2").value;
    const result = checkPassword(password);
    let passwordError = "";
    let againError = "";

    if (!result.length || !result.upper || !result.number) {
      passwordError = "The password does not follow all the rules above.";
    }

    if (password2 === "") {
      againError = "Please type the password again.";
    } else if (password2 !== password) {
      againError = "The two passwords are not the same.";
    }

    setError("regPassword", passwordError);
    setError("regPassword2", againError);
    return passwordError === "" && againError === "";
  }

  function checkStep3() {
    let agreeError = "";
    if (!document.getElementById("regAgree").checked) {
      agreeError = "Please tick the box to continue.";
    }

    setError("regAgree", agreeError);
    return agreeError === "";
  }

  if (registerForm) {
    const steps = registerForm.querySelectorAll(".step");
    const circles = document.querySelectorAll("#progress li");
    const backBtn = document.getElementById("backBtn");
    const nextBtn = document.getElementById("nextBtn");
    let step = 1; // the step that is showing: 1, 2 or 3

    // show one step and update the progress circles
    function showStep(number) {
      step = number;

      // i starts from 0, so step 1 is i = 0
      for (let i = 0; i < 3; i++) {
        steps[i].hidden = true;
        circles[i].classList.remove("now", "done");
        circles[i].removeAttribute("aria-current");

        if (i < step - 1) {
          circles[i].classList.add("done");
        }
      }

      steps[step - 1].hidden = false;
      circles[step - 1].classList.add("now");
      circles[step - 1].setAttribute("aria-current", "step");

      // no Back button on step 1
      if (step === 1) {
        backBtn.hidden = true;
      } else {
        backBtn.hidden = false;
      }

      if (step === 3) {
        nextBtn.textContent = "Create Account";
      } else {
        nextBtn.textContent = "Next";
      }

      // last step: show what the user typed
      document.getElementById("checkName").textContent = getValue("regName");
      document.getElementById("checkEmail").textContent = getValue("regEmail");
      document.getElementById("checkPhone").textContent = getValue("regPhone");

      steps[step - 1].querySelector("input").focus();
    }

    backBtn.addEventListener("click", function () {
      showStep(step - 1);
    });

    // "Next" and "Create Account" are the same button
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault(); // stop the page from reloading

      // check the step that is showing
      let correct;
      if (step === 1) {
        correct = checkStep1();
      } else if (step === 2) {
        correct = checkStep2();
      } else {
        correct = checkStep3();
      }

      // stop here if there is a mistake
      if (!correct) {
        registerForm.querySelector(".error").focus();
        return;
      }

      if (step < 3) {
        showStep(step + 1);
        return;
      }

      // all 3 steps are correct: save the account
      const name = getValue("regName");
      const email = getValue("regEmail");

      saveAccount({ name: name, email: email, phone: getValue("regPhone"), password: regPassword.value });

      // remember the name and email to show on register-success.html
      sessionStorage.setItem("scarRegisterName", name);
      sessionStorage.setItem("scarRegisterEmail", email);

      // log the new member in
      logIn({ name: name, email: email });

      nextBtn.disabled = true; // no second click
      showToast("Account created! Redirecting...");
      setTimeout(function () {
        openNextPage("register-success.html");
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
      logIn(account);

      showToast("Login successful! Redirecting...");
      setTimeout(function () {
        openNextPage("login-success.html");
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

  // not logged in: go to the login page
  if (userEmail && !loginEmail) {
    window.location.replace("login.html");
  }

  if (userEmail && loginEmail) {
    userEmail.textContent = loginEmail;

    // greet the user by name
    const account = findAccount(loginEmail);
    if (account) {
      document.getElementById("userName").textContent = account.name;
    }
  }


  // ---------- register-success.html: show the new member ----------
  const newUser = document.getElementById("newUser");
  const savedName = sessionStorage.getItem("scarRegisterName");
  const savedEmail = sessionStorage.getItem("scarRegisterEmail");

  // did not register: go to the login page
  if (newUser && !savedName) {
    window.location.replace("login.html");
  }

  if (newUser && savedName) {
    newUser.textContent = savedName + " (" + savedEmail + ")";
  }

});
