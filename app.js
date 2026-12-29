import counterWrapper from "./scripts/secretwarsCounter.js";

counterWrapper();

const nav = document.getElementById("nav");
const toggleBtn = document.getElementById("navToggle");
toggleBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
});
