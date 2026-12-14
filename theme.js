/* =========================================================
   SCAR — Global Light / Dark Mode Controller (theme.js)
   ========================================================= */
(function () {
  var STORAGE_KEY = "scarTheme";
  var root = document.documentElement;

  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch (e) {}
    return "dark";
  }

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
      theme = "dark";
    }
    updateToggleButton(theme);
  }

  function updateToggleButton(theme) {
    var btn = document.getElementById("themeToggleBtn");
    if (!btn) return;
    var isLight = theme === "light";
    var nextLabel = isLight ? "Switch to Dark Mode" : "Switch to Light Mode";
    btn.setAttribute("aria-label", nextLabel);
    btn.setAttribute("title", nextLabel);
    btn.setAttribute("aria-pressed", isLight ? "true" : "false");

    var iconEl = btn.querySelector(".theme-icon");
    var textEl = btn.querySelector(".theme-label");

    if (iconEl) {
      if (isLight) {
        // Moon icon (currently light -> click for dark)
        iconEl.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>' +
          "</svg>";
      } else {
        // Sun icon (currently dark -> click for light)
        iconEl.innerHTML =
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="12" cy="12" r="4"></circle>' +
          '<line x1="12" y1="2" x2="12" y2="4"></line>' +
          '<line x1="12" y1="20" x2="12" y2="22"></line>' +
          '<line x1="4.93" y1="4.93" x2="6.34" y2="6.34"></line>' +
          '<line x1="17.66" y1="17.66" x2="19.07" y2="19.07"></line>' +
          '<line x1="2" y1="12" x2="4" y2="12"></line>' +
          '<line x1="20" y1="12" x2="22" y2="12"></line>' +
          '<line x1="4.93" y1="19.07" x2="6.34" y2="17.66"></line>' +
          '<line x1="17.66" y1="6.34" x2="19.07" y2="4.93"></line>' +
          "</svg>";
      }
    }

    if (textEl) {
      textEl.textContent = isLight ? "Dark" : "Light";
    }
  }

  // Apply immediately in <head> before paint to prevent flicker
  var initialTheme = getSavedTheme();
  applyTheme(initialTheme);

  window.addEventListener("DOMContentLoaded", function () {
    applyTheme(getSavedTheme());
    var btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        var current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
        var next = current === "light" ? "dark" : "light";
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (e) {}
        applyTheme(next);
      });
    }
  });
})();
