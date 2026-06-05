// --- menu ---

const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("side-menu");
const text = document.getElementById("menu-text");
const heroText = document.querySelector(".hero-text");

toggle.addEventListener("click", (e) => {

  e.stopPropagation();

  menu.classList.toggle("open");

  if (menu.classList.contains("open")) {
    text.textContent = "FERMER";
  } else {
    text.textContent = "MENU";
  }

});

/* fermer en cliquant n'importe où */

document.addEventListener("click", () => {

  menu.classList.remove("open");
  text.textContent = "MENU";

});

/* empêcher fermeture quand on clique dans le menu */

menu.addEventListener("click", (e) => {
  e.stopPropagation();
});

// --- lien homepage ---

heroText.addEventListener("click", () => {

  // empêcher le redirect si le menu est ouvert
  if (menu.classList.contains("open")) return;

  window.location.href = "../pages/vol1.html";

});