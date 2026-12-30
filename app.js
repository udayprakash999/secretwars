import {
  fetchData,
  fetchDoomsday,
  fetchUpcoming,
} from "./scripts/fetchData.js";
import counterWrapper from "./scripts/secretwarsCounter.js";

counterWrapper();

// nav
const nav = document.querySelector("nav");
const navIcon = document.getElementById("navIcon");
navIcon.addEventListener("click", () => {
  nav.classList.toggle("active");
});
// header
const hero = document.querySelectorAll(".hero");
const heroBtns = document.querySelectorAll(".heroBtn");
const secretWarsHero = document.getElementById("secretWars");
const doomsdayHero = document.getElementById("doomsday");
const secretWarsBtn = document.getElementById("sw");
const doomsdayBtn = document.getElementById("doom");

heroBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    hero.forEach((e) => {
      e.classList.remove("activeHero");
    });
    const tag = btn.dataset.tag;
    if (tag === "doom") {
      doomsdayHero.classList.add("activeHero");
    } else {
      secretWarsHero.classList.add("activeHero");
    }
    console.log(btn.dataset.tag);
  });
});

fetchDoomsday();

// doomsdayBtn.addEventListener("click", () => {
// });
// secretWarsBtn.addEventListener("click", () => {
// });

// const movieTabs = document.querySelectorAll(".movieTab");
// movieTabs.forEach((tab) => {
//   tab.addEventListener("click", () => {
//     const tabId = tab.dataset.tab;
//     console.log(tabId);
//     fetchData(tabId);
//   });
// });
// fetchData("phase1");
// fetchUpcoming();
