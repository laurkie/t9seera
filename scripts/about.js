// --- menu ---
const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("side-menu");
const text = document.getElementById("menu-text");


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

/* empêcher fermeture quand on clique DANS le menu */
menu.addEventListener("click", (e) => {
  e.stopPropagation();
});

const images = [
  "../assets/pictures/photo1.JPG",
  "../assets/pictures/photo2.JPG",
  "../assets/pictures/photo3.JPG",
  "../assets/pictures/photo4.jpg",
  "../assets/pictures/photo5.jpg",
  "../assets/pictures/photo6.jpg",
  "../assets/pictures/photo7.jpg",
  "../assets/pictures/photo8.jpg",
  "../assets/pictures/photo9.jpg",
  "../assets/pictures/photo10.jpg",
  "../assets/pictures/photo11.jpg",
  "../assets/pictures/photo12.jpg",
  "../assets/pictures/photo13.jpg",
  "../assets/pictures/photo14.jpg",
  "../assets/pictures/photo15.jpeg",
  "../assets/pictures/photo16.jpeg",
  "../assets/pictures/photo17.jpeg",
  "../assets/pictures/photo18.jpeg",
  "../assets/pictures/photo19.jpeg",
  "../assets/pictures/photo20.jpeg",
  "../assets/pictures/photo21.jpeg",
  "../assets/pictures/photo22.jpeg",
  "../assets/pictures/photo23.jpg",
  "../assets/pictures/photo24.MOV",
  "../assets/pictures/photo25.MOV",
  "../assets/pictures/photo26.jpg",
  "../assets/pictures/photo27.jpeg",
];

let index = 0;

const mainImage = document.getElementById("mainImage");
const leftImg = document.getElementById("leftImg");
const rightImg = document.getElementById("rightImg");
const centerMini = document.getElementById("centerMini");

function update() {
  const len = images.length;

  mainImage.src = images[index];
  centerMini.src = images[index];
  leftImg.src = images[(index - 1 + len) % len];
  rightImg.src = images[(index + 1) % len];
}

function next() {
  index = (index + 1) % images.length;
  update();
}

function prev() {
  index = (index - 1 + images.length) % images.length;
  update();
}

leftImg.onclick = prev;
rightImg.onclick = next;

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") prev();
  if (e.key === "ArrowRight") next();
});

update();

