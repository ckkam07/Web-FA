window.addEventListener("DOMContentLoaded", () => {
    const hasGsap = typeof gsap !== "undefined";

    const registerForm = document.getElementById("registerForm");
    const loginForm = document.getElementById("loginForm");
    const resetForm = document.getElementById("resetForm");
    const toast = document.getElementById("accountToast");
    let toastTimer;

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 3500);
    }

    // 读取所有已注册账号（内置测试账号：member@scar.com / Scar1234）
    function getRegisteredAccounts() {
        const defaultAccount = [
            { name: "SCAR Member", email: "member@scar.com", password: "Scar1234" }
        ];
        try {
            const saved = JSON.parse(localStorage.getItem("scarAccounts") || "[]");
            return Array.isArray(saved) && saved.length ? saved : defaultAccount;
        } catch {
            return defaultAccount;
        }
    }

    function saveRegisteredAccount(name, email, password) {
        const list = getRegisteredAccounts();
        const normalized = email.toLowerCase();
        if (!list.some((acc) => acc.email.toLowerCase() === normalized)) {
            list.push({ name, email, password });
            localStorage.setItem("scarAccounts", JSON.stringify(list));
        }
    }

    // 触发输入框错误红框晃动
    function triggerInputError(inputEl) {
        if (!inputEl) return;
        inputEl.classList.remove("is-error");
        void inputEl.offsetWidth;
        inputEl.classList.add("is-error");
        inputEl.focus();
    }

    // A. login.html 专属：跑车驶出动画
    if (document.querySelector(".account-car-stage") && hasGsap) {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(".account-hero-glow",
            { opacity: 0, scale: 0.75 },
            { opacity: 1, scale: 1, duration: 1.1 }
        )
        .fromTo(".account-car-stage",
            { opacity: 0, x: 90, scale: 0.8 },
            { opacity: 1, x: 0, scale: 1, duration: 1.1 },
            "-=0.85"
        )
        .fromTo(".account-car-photo",
            { filter: "brightness(0.4) contrast(1.4)" },
            { filter: "brightness(1.85) contrast(1.4)", duration: 0.12, repeat: 3, yoyo: true },
            "-=0.45"
        )
        .to(".account-car-photo", {
            filter: "brightness(1.16) contrast(1.4)",
            duration: 0.35
        })
        .fromTo(".account-car-floor-glow",
            { opacity: 0, scaleX: 0.2 },
            { opacity: 1, scaleX: 1, duration: 0.7 },
            "-=0.55"
        )
        .fromTo(".account-hero-copy",
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65 },
            "-=0.7"
        )
        .fromTo(".account-card",
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, stagger: 0.14 },
            "-=0.45"
        );
    }

    // B. 注册密码格式实时检查
    const regPasswordInput = document.getElementById("regPassword");
    const passwordRulesList = document.getElementById("passwordRules");

    function checkPasswordRules(pwd) {
        return {
            length: pwd.length >= 8,
            upper: /[A-Z]/.test(pwd),
            number: /[0-9]/.test(pwd)
        };
    }

    if (regPasswordInput && passwordRulesList) {
        regPasswordInput.addEventListener("input", () => {
            const status = checkPasswordRules(regPasswordInput.value);
            passwordRulesList.querySelectorAll("li").forEach((item) => {
                const ruleKey = item.getAttribute("data-rule");
                const icon = item.querySelector(".rule-icon");
                if (status[ruleKey]) {
                    item.classList.add("is-valid");
                    if (icon) icon.innerHTML = "&#10003;";
                } else {
                    item.classList.remove("is-valid");
                    if (icon) icon.innerHTML = "&#9675;";
                }
            });
        });
    }

    // C. 注册表单提交（含已注册账号检测）
    if (registerForm) {
        const regEmailInput = registerForm.querySelector('input[type="email"]');

        if (regEmailInput) {
            regEmailInput.addEventListener("input", () => regEmailInput.classList.remove("is-error"));
        }

        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const inputs = registerForm.querySelectorAll("input");
            const fullName = inputs[0]?.value.trim() || "";
            const email = regEmailInput?.value.trim() || "";
            const pwd = regPasswordInput ? regPasswordInput.value : "";

            const accounts = getRegisteredAccounts();
            if (accounts.some((acc) => acc.email.toLowerCase() === email.toLowerCase())) {
                triggerInputError(regEmailInput);

                if (loginForm) {
                    const loginEmailInput = loginForm.querySelector('input[type="email"]');
                    const loginPwdInput = loginForm.querySelector('input[type="password"]');
                    if (loginEmailInput) loginEmailInput.value = email;
                    if (loginPwdInput) loginPwdInput.focus();
                }

                showToast("This email is already registered! Please log in on the right.");
                return;
            }

            const status = checkPasswordRules(pwd);
            if (!status.length || !status.upper || !status.number) {
                triggerInputError(regPasswordInput);
                showToast("Please meet all password requirements first.");
                return;
            }

            const finalName = fullName || "SCAR Member";
            saveRegisteredAccount(finalName, email, pwd);
            sessionStorage.setItem("scarRegisterName", finalName);
            sessionStorage.setItem("scarRegisterEmail", email);

            showToast("Account created! Redirecting...");
            setTimeout(() => {
                window.location.href = "register-success.html";
            }, 600);
        });
    }

    // D. 登录表单提交（校验邮箱是否存在 + 密码是否正确）
    if (loginForm) {
        const loginEmailInput = loginForm.querySelector('input[type="email"]');
        const loginPwdInput = loginForm.querySelector('input[type="password"]');

        if (loginEmailInput) {
            loginEmailInput.addEventListener("input", () => loginEmailInput.classList.remove("is-error"));
        }
        if (loginPwdInput) {
            loginPwdInput.addEventListener("input", () => loginPwdInput.classList.remove("is-error"));
        }

        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = loginEmailInput?.value.trim() || "";
            const pwd = loginPwdInput ? loginPwdInput.value : "";

            const accounts = getRegisteredAccounts();
            const matchedAccount = accounts.find(
                (acc) => acc.email.toLowerCase() === email.toLowerCase()
            );

            if (!matchedAccount) {
                triggerInputError(loginEmailInput);
                showToast("Account not found! Please create an account first.");
                return;
            }

            if (matchedAccount.password !== pwd) {
                if (loginPwdInput) loginPwdInput.value = "";
                triggerInputError(loginPwdInput);
                showToast("Wrong password! Please try again.");
                return;
            }

            sessionStorage.setItem("scarLoginEmail", matchedAccount.email);
            showToast("Login successful! Redirecting...");
            setTimeout(() => {
                window.location.href = "login-success.html";
            }, 600);
        });
    }

    // E. 重置密码表单提交（校验邮箱是否已注册）
    if (resetForm) {
        const resetEmailInput = resetForm.querySelector('input[type="email"]');

        if (resetEmailInput) {
            resetEmailInput.addEventListener("input", () => resetEmailInput.classList.remove("is-error"));
        }

        resetForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = resetEmailInput?.value.trim() || "";
            const accounts = getRegisteredAccounts();
            const exists = accounts.some(
                (acc) => acc.email.toLowerCase() === email.toLowerCase()
            );

            if (!exists) {
                triggerInputError(resetEmailInput);
                showToast("Email not found! Please check or create an account.");
                return;
            }

            if (resetEmailInput) resetEmailInput.value = "";
            showToast(`Password reset link has been sent to ${email}!`);
        });
    }

    // F. login-success.html 专属
    const emailEl = document.getElementById("loggedInEmail");
    if (emailEl) {
        const savedEmail = sessionStorage.getItem("scarLoginEmail");
        if (savedEmail) {
            emailEl.textContent = savedEmail;
        }
    }

    // G. register-success.html 专属
    const infoEl = document.getElementById("registeredUserInfo");
    if (infoEl) {
        const savedName = sessionStorage.getItem("scarRegisterName");
        const savedEmail = sessionStorage.getItem("scarRegisterEmail");

        if (savedName && savedEmail) {
            infoEl.textContent = `${savedName} (${savedEmail})`;
        } else if (savedName) {
            infoEl.textContent = savedName;
        } else if (savedEmail) {
            infoEl.textContent = savedEmail;
        }
    }

    // H. 成功页共用入场动画（适配 .success-card）
    if (document.querySelector(".success-card") && hasGsap) {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(".success-card",
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65 }
        )
        .fromTo(".status-badge",
            { scale: 0.5, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.45 },
            "-=0.35"
        );
    }
});