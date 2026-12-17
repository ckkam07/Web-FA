// theme.js
// Light / dark mode button, used on every page.
// The choice is saved in localStorage so the next page opens in the same mode.
// This file is loaded in <head> (not at the end), so the colours change
// before the page shows and there is no white flash.

// everything is inside one function so the names used here
// (html, setTheme ...) do not clash with names in the other js files
function startTheme() {
  const html = document.documentElement; // the <html> tag

  // read the saved mode, dark is the default
  function getSavedTheme() {
    if (localStorage.getItem("scarTheme") === "light") {
      return "light";
    }
    return "dark";
  }

  // sun icon (shown in dark mode) and moon icon (shown in light mode)
  const sunIcon =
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
    '</svg>';

  const moonIcon =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>' +
    '</svg>';

  // change the page colours: data-theme="light" on <html> turns on the light mode CSS
  function setTheme(theme) {
    if (theme === "light") {
      html.setAttribute("data-theme", "light");
    } else {
      html.removeAttribute("data-theme");
    }

    // the button may not exist yet if the page is still loading
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      if (theme === "light") {
        btn.querySelector(".theme-icon").innerHTML = moonIcon;
        btn.querySelector(".theme-label").textContent = "Dark";
        btn.title = "Switch to Dark Mode";
        btn.setAttribute("aria-label", "Switch to Dark Mode");
      } else {
        btn.querySelector(".theme-icon").innerHTML = sunIcon;
        btn.querySelector(".theme-label").textContent = "Light";
        btn.title = "Switch to Light Mode";
        btn.setAttribute("aria-label", "Switch to Light Mode");
      }
    }
  }

  // 1. set the colours straight away
  setTheme(getSavedTheme());

  // 2. when the page has loaded, update the button and make it clickable
  document.addEventListener("DOMContentLoaded", function () {
    setTheme(getSavedTheme());

    document.getElementById("themeToggleBtn").addEventListener("click", function () {
      let next = "light";
      if (getSavedTheme() === "light") {
        next = "dark";
      }
      localStorage.setItem("scarTheme", next);
      setTheme(next);
    });
  });
}

startTheme();
