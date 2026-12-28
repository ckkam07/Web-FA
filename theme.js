// theme.js
// Light / dark mode switch, used on every page.
// The sun, moon, clouds and stars are drawn in style.css.
// The choice is saved in localStorage so the next page opens in the same mode.
// This file is loaded in <head> (not at the end), so the colours change
// before the page shows and there is no white flash.

// everything is inside one function so the names used here
// (html, setTheme ...) do not clash with names in the other js files
function startTheme() {
  const html = document.documentElement; // the <html> tag

  // read the saved mode, light is the default
  function getSavedTheme() {
    if (localStorage.getItem("scarTheme") === "dark") {
      return "dark";
    }
    return "light";
  }

  // change the page colours: data-theme="light" on <html> turns on the light mode CSS
  function setTheme(theme) {
    if (theme === "light") {
      html.setAttribute("data-theme", "light");
    } else {
      html.removeAttribute("data-theme");
    }

    // the button may not exist yet if the page is still loading
    const btn = document.getElementById("themeBtn");
    if (btn) {
      if (theme === "light") {
        btn.title = "Switch to Dark Mode";
        btn.setAttribute("aria-label", "Switch to Dark Mode");
      } else {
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

    document.getElementById("themeBtn").addEventListener("click", function () {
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
