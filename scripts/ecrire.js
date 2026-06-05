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

// =========================
// GUESTBOOK
// =========================

const input = document.getElementById("message-input");
const button = document.getElementById("submit-message");

const container = document.getElementById("floating-messages");

// stockage local
let messages = JSON.parse(localStorage.getItem("guestMessages")) || [];

// afficher les anciens
messages.forEach(createMessage);

// ajouter un message
button.addEventListener("click", () => {

  const text = input.value.trim();

  if (text === "") return;

  messages.push(text);

  localStorage.setItem(
    "guestMessages",
    JSON.stringify(messages)
  );

  createMessage(text);

  input.value = "";

});

// création visuelle
function createMessage(text) {

  const div = document.createElement("div");

  div.classList.add("message");

  div.textContent = text;

  // position aléatoire
  div.style.left = Math.random() * 85 + "%";
  div.style.top = Math.random() * 85 + "%";

  // animation variable
  div.style.animationDuration =
    (8 + Math.random() * 12) + "s";

  // taille variable
  div.style.fontSize =
    (0.9 + Math.random() * 0.8) + "rem";

  container.appendChild(div);
}


input.addEventListener("keydown", (e) => {

  if (e.key === "Enter" && !e.shiftKey) {

    e.preventDefault();

    button.click();

  }

});

const burger = document.getElementById("burger");

burger.addEventListener("click", (e) => {
  e.stopPropagation();
  menu.classList.toggle("open");

  if (menu.classList.contains("open")) {
    text.textContent = "FERMER";
  } else {
    text.textContent = "MENU";
  }
});