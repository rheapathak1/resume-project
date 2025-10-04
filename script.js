// Dark mode toggle
const toggle = document.getElementById("theme-toggle");
let dark = false;

toggle.addEventListener("click", () => {
  dark = !dark;
  if (dark) {
    document.body.style.setProperty("--bg", "#121212");
    document.body.style.setProperty("--text", "#f0f0f0");
    toggle.textContent = "☀️ Toggle Light Mode";
  } else {
    document.body.style.setProperty("--bg", "#f9f9f9");
    document.body.style.setProperty("--text", "#333");
    toggle.textContent = "🌙 Toggle Dark Mode";
  }
});
 // This file is empty.