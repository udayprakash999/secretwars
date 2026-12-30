import { fetchData, fetchUpcoming } from "./scripts/fetchData.js";
import counterWrapper from "./scripts/secretwarsCounter.js";

counterWrapper();

const nav = document.getElementById("nav");
const toggleBtn = document.getElementById("navToggle");
toggleBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
});

const movieTabs = document.querySelectorAll(".movieTab");
movieTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const tabId = tab.dataset.tab;
    console.log(tabId);
    fetchData(tabId);
  });
});
fetchData("phase1");
fetchUpcoming();
