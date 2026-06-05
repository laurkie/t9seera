let activeWords = new Set();

// --- Données : mots et morceaux associés ---
const words = {

"agitation": [  
  {
    type: "link",
    title: "Rage Against The Machine - Killing In The Name",
    url: "https://www.youtube.com/watch?v=bWXazVhlyxQ"
  }
],

"souvenir": [  
  {
    type: "link",
    title: "Rage Against The Machine - Killing In The Name",
    url: "https://www.youtube.com/watch?v=bWXazVhlyxQ"
  }
],

"présence": [
  {
    type: "link",
    title: "Rage Against The Machine - Killing In The Name",
    url: "https://www.youtube.com/watch?v=bWXazVhlyxQ"
  },
  {
    type: "link",
    title: "Anouar Brahem - Le Pas Du Chat Noir",
    url: "https://www.youtube.com/watch?v=fKSbhaScNWE"
  }
],

"poétique": [  
  {
    type: "link",
    title: "Catherine Ribeiro - Paix",
    url: "https://www.youtube.com/watch?v=CpJl3dY8jDc"
  }
],

"colère positive": [  
  {
    type: "link",
    title: "Catherine Ribeiro - Paix",
    url: "https://www.youtube.com/watch?v=CpJl3dY8jDc"
  }
],

"révolte": [
  {
    type: "link",
    title: "Catherine Ribeiro - Paix",
    url: "https://www.youtube.com/watch?v=CpJl3dY8jDc"
  },
  {
    type: "link",
    title: "Daniel Balavoine - La Réponse",
    url: "https://www.youtube.com/watch?v=SxsrwGHGeFY"
  },
  {
    type: "link",
    title: "Diam's - La Boulette",
    url: "https://www.youtube.com/watch?v=OC2R5fvJsxo"
  }
],

"colère douce": [  
  {
    type: "link",
    title: "Catherine Ribeiro - Paix",
    url: "https://www.youtube.com/watch?v=CpJl3dY8jDc"
  }
],

"autodestruction": [  
  {
    type: "link",
    title: "Catherine Ribeiro - Paix",
    url: "https://www.youtube.com/watch?v=CpJl3dY8jDc"
  }
],

"mijoter": [  
  {
    type: "link",
    title: "Catherine Ribeiro - Paix",
    url: "https://www.youtube.com/watch?v=CpJl3dY8jDc"
  }
],

"chercher": [
  {
    type: "link",
    title: "Maglera Doe Boy - Memoirs",
    url: "https://www.youtube.com/watch?v=VdIrLHj5Tmg"
  },
  {
    type: "link",
    title: "Diam's - La Boulette",
    url: "https://www.youtube.com/watch?v=OC2R5fvJsxo"
  }
],

"colère dans le ventre": [  
  {
    type: "link",
    title: "Maglera Doe Boy - Memoirs",
    url: "https://www.youtube.com/watch?v=VdIrLHj5Tmg"
  }
],

"cyclique": [  
  {
    type: "link",
    title: "Maglera Doe Boy - Memoirs",
    url: "https://www.youtube.com/watch?v=VdIrLHj5Tmg"
  }
],

"se réapproprier": [
  {
    type: "link",
    title: "Maglera Doe Boy - Memoirs",
    url: "https://www.youtube.com/watch?v=VdIrLHj5Tmg"
  },
  {
    type: "link",
    title: "Marilina Bertoldi - Autoestima",
    url: "https://www.youtube.com/watch?v=DKC840K86y4"
  }
],

"expérimenter": ["Descent - Unknown"],

"bruit": ["Descent - Unknown"],

"rutilant": ["Descent - Unknown"],

"pattern": ["Descent - Unknown"],

"enjailler": ["Descent - Unknown"],

"texture": ["Descent - Unknown"],

"détresse": [  
  {
    type: "link",
    title: "Willillah - Conscript",
    url: "https://www.youtube.com/watch?v=DKC840K86y4"
  }
],

"densité": [  
  {
    type: "link",
    title: "Willillah - Conscript",
    url: "https://www.youtube.com/watch?v=DKC840K86y4"
  }
],

"manifestation": [
  {
    type: "link",
    title: "Willillah - Conscript",
    url: "https://www.youtube.com/watch?v=DKC840K86y4"
  },
  {
    type: "link",
    title: "Vivir Quintana - Canción Sin Miedo",
    url: "https://www.youtube.com/watch?v=yWjESXDhMJI"
  }
],

"douceur": [  
  {
    type: "link",
    title: "Oumeima El Khalil - Asfour (Sparrow)",
    url: "https://www.youtube.com/watch?v=Yop7G3RoEeM"
  }
],

"liberté": [
  {
    type: "link",
    title: "Oumeima El Khalil - Asfour (Sparrow)",
    url: "https://www.youtube.com/watch?v=Yop7G3RoEeM"
  },
  {
    type: "link",
    title: "Ginevra - Sconosciuti",
    url: "https://www.youtube.com/watch?v=FbxEReJBGu0"
  }
],

"frontière": [  
  {
    type: "link",
    title: "Oumeima El Khalil - Asfour (Sparrow)",
    url: "https://www.youtube.com/watch?v=Yop7G3RoEeM"
  }
],

"droits humains": [  
  {
    type: "link",
    title: "Oumeima El Khalil - Asfour (Sparrow)",
    url: "https://www.youtube.com/watch?v=Yop7G3RoEeM"
  }
],

"tristesse": [
  {
    type: "link",
    title: "Oumeima El Khalil - Asfour (Sparrow)",
    url: "https://www.youtube.com/watch?v=Yop7G3RoEeM"
  },
  {
    type: "link",
    title: "Miley Cyrus - Flowers",
    url: "https://www.youtube.com/watch?v=G7KNmW9a75Y"
  },
  {
    type: "link",
    title: "Candan Erçetin - Yalan",
    url: "https://www.youtube.com/watch?v=zlviStCMzFk"
  },
  {
    type: "link",
    title: "Trust - Antisocial",
    url: "https://www.youtube.com/watch?v=Q2tusw6gKXs"
  }
],

"face A": [
  {
    type: "link",
    title: "face A",
    url: "https://www.mixcloud.com/nabila-halim/%D8%A7%D9%84%D8%AD%D8%B5%D9%8A%D8%B1%D8%A9-%D9%88-%D8%A7%D9%84%D8%AA%D9%82%D8%B5%D9%8A%D8%B1%D8%A9-face-a/"
  }
],

"face B": [
  {
    type: "link",
    title: "face B",
    url: "https://www.mixcloud.com/nabila-halim/%D8%A7%D9%84%D8%AD%D8%B5%D9%8A%D8%B1%D8%A9-%D9%88-%D8%A7%D9%84%D8%AA%D9%82%D8%B5%D9%8A%D8%B1%D8%A9-face-b/"
  }
],

"injustice": [
  {
    type: "link",
    title: "Oumeima El Khalil - Asfour (Sparrow)",
    url: "https://www.youtube.com/watch?v=Yop7G3RoEeM"
  },
  {
    type: "link",
    title: "Linton Kwesi Johnson - Fite Dem Back",
    url: "https://www.youtube.com/watch?v=4QDLXZRhqAA"
  }
],

"mélancolie": [
  {
    type: "link",
    title: "Oumeima El Khalil - Asfour (Sparrow)",
    url: "https://www.youtube.com/watch?v=Yop7G3RoEeM"
  },
  {
    type: "link",
    title: "Max Richter - Summer 2",
    url: "https://www.youtube.com/watch?v=O__7hog-yHI"
  },
  {
    type: "link",
    title: "Trust - Antisocial",
    url: "https://www.youtube.com/watch?v=Q2tusw6gKXs"
  }
],

"nostalgie": [
  {
    type: "link",
    title: "Oumeima El Khalil - Asfour (Sparrow)",
    url: "https://www.youtube.com/watch?v=Yop7G3RoEeM"
  },
  {
    type: "link",
    title: "Merope - Ganiau",
    url: "https://www.youtube.com/watch?v=wSI5e23k1Q4"
  }
],

"chagrin": [
  {
    type: "link",
    title: "Akram Missaoui - Alik Enti",
    url: "https://www.youtube.com/watch?v=Vr2WXn2OUOY"
  },
],

"séparation": [
  {
    type: "link",
    title: "Akram Missaoui - Alik Enti",
    url: "https://www.youtube.com/watch?v=Vr2WXn2OUOY"
  }
],

"transition": [
  {
    type: "link",
    title: "Akram Missaoui - Alik Enti",
    url: "https://www.youtube.com/watch?v=Vr2WXn2OUOY"
  }
],

"mal au coeur": [
  {
    type: "link",
    title: "Akram Missaoui - Alik Enti",
    url: "https://www.youtube.com/watch?v=Vr2WXn2OUOY"
  }
],

"chaleur": [
    {
    type: "link",
    title: "Max Richter - Summer 2",
    url: "https://www.youtube.com/watch?v=O__7hog-yHI"
  }
],

"fatigue": [
  {
    type: "link",
    title: "Max Richter - Summer 2",
    url: "https://www.youtube.com/watch?v=O__7hog-yHI"
  },
  {
    type: "link",
    title: "Nihiloxica - Endongo",
    url: "https://www.youtube.com/watch?v=dqm4UD2JjRg"
  }
],

"user": [
    {
    type: "link",
    title: "Max Richter - Summer 2",
    url: "https://www.youtube.com/watch?v=O__7hog-yHI"
  }
],

"digérer": [
  {
    type: "link",
    title: "Max Richter - Summer 2",
    url: "https://www.youtube.com/watch?v=O__7hog-yHI"
  },
  {
    type: "link",
    title: "Anouar Brahem - Le Pas Du Chat Noir",
    url: "https://www.youtube.com/watch?v=fKSbhaScNWE"
  }
],

"névrose": [
  {
    type: "link",
    title: "Max Richter - Summer 2",
    url: "https://www.youtube.com/watch?v=O__7hog-yHI"
  }
],

"joie": [
  {
    type: "link",
    title: "Nihiloxica - Endongo",
    url: "https://www.youtube.com/watch?v=dqm4UD2JjRg"
  },
],

"espoir": [
    {
    type: "link",
    title: "Nihiloxica - Endongo",
    url: "https://www.youtube.com/watch?v=dqm4UD2JjRg"
  }
],

"s'énerver": [
  {
    type: "link",
    title: "Nihiloxica - Endongo",
    url: "https://www.youtube.com/watch?v=dqm4UD2JjRg"
  },
  {
    type: "link",
    title: "Linton Kwesi Johnson - Fite Dem Back",
    url: "https://www.youtube.com/watch?v=4QDLXZRhqAA"
  }
],

"colère profonde": [
    {
    type: "link",
    title: "M. Lamar - The demon rising",
    url: "https://www.youtube.com/watch?v=hQGrx72phdk"
  }
],

"crier": [
  {
    type: "link",
    title: "M. Lamar - The demon rising",
    url: "https://www.youtube.com/watch?v=hQGrx72phdk"
  }
],

"hurler": [  
  {
    type: "link",
    title: "Kelis - Caught Out There",
    url: "https://www.youtube.com/watch?v=N3JFwd1bk4Q"
  }
],

"rage": [
  {
    type: "link",
    title: "Kelis - Caught Out There",
    url: "https://www.youtube.com/watch?v=N3JFwd1bk4Q"
  },
  {
    type: "link",
    title: "Mohamad Antar - Ana El Shab",
    url: "https://www.youtube.com/watch?v=dOB74J2JLHY"
  },
  {
    type: "link",
    title: "K.O.G - Money",
    url: "https://www.youtube.com/watch?v=MrREEYG9j4U"
  }
],

"ras le bol": [
    {
    type: "link",
    title: "Kelis - Caught Out There",
    url: "https://www.youtube.com/watch?v=N3JFwd1bk4Q"
  }
],

"patriarcat": [  
  {
    type: "link",
    title: "Kelis - Caught Out There",
    url: "https://www.youtube.com/watch?v=N3JFwd1bk4Q"
  }
],

"racisme": [
  {
    type: "link",
    title: "Kelis - Caught Out There",
    url: "https://www.youtube.com/watch?v=N3JFwd1bk4Q"
  },
  {
    type: "link",
    title: "Omar Offendum - Destiny",
    url: "https://www.youtube.com/watch?v=xhVAA01kQpA"
  },
  {
    type: "link",
    title: "Linton Kwesi Johnson - Fite Dem Back",
    url: "https://www.youtube.com/watch?v=4QDLXZRhqAA"
  },
  {
    type: "link",
    title: "Think of One - Den Antwaarpse Shabi",
    url: "https://www.youtube.com/watch?v=F_tLySK2Ecg"
  }
],

"capitalisme": [
  {
    type: "link",
    title: "Kelis - Caught Out There",
    url: "https://www.youtube.com/watch?v=N3JFwd1bk4Q"
  },
  {
    type: "link",
    title: "Lotic - Hunted",
    url: "https://www.youtube.com/watch?v=v3HpvxUyQ5Q"
  }
],

"destin": [
  {
    type: "link",
    title: "Omar Offendum - Destiny",
    url: "https://www.youtube.com/watch?v=xhVAA01kQpA"
  },
  {
    type: "link",
    title: "Miley Cyrus - Flowers",
    url: "https://www.youtube.com/watch?v=G7KNmW9a75Y"
  }
],

"paix": [
    {
    type: "link",
    title: "Omar Offendum - Destiny",
    url: "https://www.youtube.com/watch?v=xhVAA01kQpA"
  }
],

"féministe": [
  {
    type: "link",
    title: "Little Simz - Venom",
    url: "https://www.youtube.com/watch?v=Kh8Q2iytzns"
  },
  {
    type: "link",
    title: "Vivir Quintana - Canción Sin Miedo",
    url: "https://www.youtube.com/watch?v=yWjESXDhMJI"
  }
],

"féminicide": [  
  {
    type: "link",
    title: "Vivir Quintana - Canción Sin Miedo",
    url: "https://www.youtube.com/watch?v=yWjESXDhMJI"
  }
],

"résistance": [
  {
    type: "link",
    title: "Janelle Monáe - Say Her Name",
    url: "https://www.youtube.com/watch?v=kQbeUN-IfyQ"
  },
  {
    type: "link",
    title: "Linton Kwesi Johnson - Fite Dem Back",
    url: "https://www.youtube.com/watch?v=4QDLXZRhqAA"
  }
],

"violence policière": [  
  {
    type: "link",
    title: "Janelle Monáe - Say Her Name",
    url: "https://www.youtube.com/watch?v=kQbeUN-IfyQ"
  }
],

"frustration": [
  {
    type: "link",
    title: "Janelle Monáe - Say Her Name",
    url: "https://www.youtube.com/watch?v=kQbeUN-IfyQ"
  },
  {
    type: "link",
    title: "Josman - Seul",
    url: "https://www.youtube.com/watch?v=8D8jFiFylf8"
  },
  {
    type: "link",
    title: "Thunderball - Bonzai Channel One",
    url: "https://www.youtube.com/watch?v=vDqdbc4eRVw"
  }
],

"famille": [
    {
    type: "link",
    title: "Merope - Ganiau",
    url: "https://www.youtube.com/watch?v=wSI5e23k1Q4"
  }
],

"rupture": [
  {
    type: "link",
    title: "Merope - Ganiau",
    url: "https://www.youtube.com/watch?v=wSI5e23k1Q4"
  }
],

"foyer": [
  {
    type: "link",
    title: "Anouar Brahem - Le Pas Du Chat Noir",
    url: "https://www.youtube.com/watch?v=fKSbhaScNWE"
  }
],

"voyage": [
  {
    type: "link",
    title: "Piers Faccini - Dunya",
    url: "https://www.youtube.com/watch?v=fKSbhaScNWE"
  }
],

"seul": [  
  {
    type: "link",
    title: "Josman - Seul",
    url: "https://www.youtube.com/watch?v=8D8jFiFylf8"
  }
],

"passé": [  
  {
    type: "link",
    title: "Josman - Seul",
    url: "https://www.youtube.com/watch?v=8D8jFiFylf8"
  }
],

"extase": [  
  {
    type: "link",
    title: "Ginevra - Sconosciuti",
    url: "https://www.youtube.com/watch?v=FbxEReJBGu0"
  }
],

"agir": [
  {
    type: "link",
    title: "Miley Cyrus - Flowers",
    url: "https://www.youtube.com/watch?v=G7KNmW9a75Y"
  },
  {
    type: "link",
    title: "Rachid Taha - Voilà Voilà",
    url: "https://www.youtube.com/watch?v=39DcpmI9s7M"
  }
],

"route": [
  {
    type: "link",
    title: "Candan Erçetin - Yalan",
    url: "https://www.youtube.com/watch?v=zlviStCMzFk"
  },
  {
    type: "link",
    title: "Trust - Antisocial",
    url: "https://www.youtube.com/watch?v=Q2tusw6gKXs"
  }
],

"danger": [
    {
    type: "link",
    title: "Duduk Ensemble - A Cool Wind Is Blowing",
    url: "https://www.youtube.com/watch?v=nUv0xyasM70"
  }
],

"culture": [
  {
    type: "link",
    title: "Think of One - Den Antwaarpse Shabi",
    url: "https://www.youtube.com/watch?v=F_tLySK2Ecg"
  },
  {
    type: "link",
    title: "Thunderball - Bonzai Channel One",
    url: "https://www.youtube.com/watch?v=vDqdbc4eRVw"
  }
],

"luttes sociales": [  
  {
    type: "link",
    title: "Linton Kwesi Johnson - Fite Dem Back",
    url: "https://www.youtube.com/watch?v=4QDLXZRhqAA"
  }
],

"guerre": [
  {
    type: "link",
    title: "Daniel Balavoine - La Réponse",
    url: "https://www.youtube.com/watch?v=SxsrwGHGeFY"
  },
  {
    type: "link",
    title: "Trust - Antisocial",
    url: "https://www.youtube.com/watch?v=Q2tusw6gKXs"
  }
],

"fascisme": [  
  {
    type: "link",
    title: "Rachid Taha - Voilà Voilà",
    url: "https://www.youtube.com/watch?v=39DcpmI9s7M"
  }
],

"danser": [  
  {
    type: "link",
    title: "Diam's - La Boulette",
    url: "https://www.youtube.com/watch?v=OC2R5fvJsxo"
  }
],

"pouvoir": ["../assets/musics/LAU - Copier Coller.mp3"],

"émancipation": ["../assets/musics/LAU - Copier Coller.mp3"],

"estime de soi": [  
  {
    type: "link",
    title: "Marilina Bertoldi - Autoestima",
    url: "https://www.youtube.com/watch?v=DKC840K86y4"
  }
],

"rock": [  
  {
    type: "link",
    title: "Marilina Bertoldi - Autoestima",
    url: "https://www.youtube.com/watch?v=DKC840K86y4"
  }
]

};

// --- Création du nuage de mots ---
const container = document.getElementById("word-cloud");
Object.keys(words).forEach(word => {
  const span = document.createElement("span");
  span.classList.add("word");
  span.textContent = word;

  // Position aléatoire sur la gauche
  span.style.top = Math.random() * 80 + "%";
  span.style.left = Math.random() * 70 + "%";

  // Animation aléatoire
  span.style.animationDuration = (5 + Math.random() * 3) + "s";
  span.style.animationDelay = Math.random() * 2 + "s";

  // Interaction : clic sur un mot
  span.addEventListener("click", () => toggleWord(word));

  container.appendChild(span);
});

// --- Afficher la liste de morceaux ---
const musicList = document.getElementById("music-list");
const tracksList = document.getElementById("tracks");
const player = document.getElementById("player");
const selectedWord = document.getElementById("selected-word");

function toggleWord(word) {

  if (activeWords.has(word)) {
    activeWords.delete(word);
  } else {
    activeWords.add(word);
  }

  updateMusicList();

  const wordElements = document.querySelectorAll(".word");

wordElements.forEach(el => {
  if (el.textContent === word) {
    el.classList.toggle("active");
  }
});
}

function updateMusicList() {

  if (activeWords.size === 0) {
    musicList.classList.remove("active");
    return;
  }

  musicList.classList.add("active");

  // afficher les mots sélectionnés
  selectedWord.innerHTML = "";

  activeWords.forEach(word => {
    const span = document.createElement("span");
    span.textContent = word + " ";
    span.classList.add("selected-word");

    // clic pour retirer le mot
    span.addEventListener("click", () => toggleWord(word));

    selectedWord.appendChild(span);
  });

  // reconstruire la liste de morceaux
  tracksList.innerHTML = "";

  let allTracks = new Set();

  activeWords.forEach(word => {
    words[word].forEach(track => {
      allTracks.add(track);
    });
  });

allTracks.forEach(track => {

  const li = document.createElement("li");

  if (typeof track === "string") {

    const name = track.split("/").pop().replace(".mp3", "");
    li.textContent = name;

    li.addEventListener("click", () => {
      playTrack(track);
    });

  } else if (track.type === "link") {

    li.textContent = track.title + " ↗";

    li.addEventListener("click", () => {
      window.open(track.url, "_blank");
    });

  }

  tracksList.appendChild(li);

})

};

function playTrack(file, title) {
  player.src = file;
  player.play();
}

// --- menu ---
const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("side-menu");
const text = document.getElementById("menu-text");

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


const wordsEl = document.querySelectorAll(".word");

wordsEl.forEach((el) => {
  smoothFloat(el);
});

function smoothFloat(el) {

  let x = parseFloat(el.style.left);
  let y = parseFloat(el.style.top);

  let vx = (Math.random() - 0.5) * 0.08;
  let vy = (Math.random() - 0.5) * 0.08;

  function animate() {

    // petit changement progressif de direction (random doux)
    //vx += (Math.random() - 0.5) * 0.0005;
    //vy += (Math.random() - 0.5) * 0.0005;

    // limiter vitesse max
    vx = Math.max(-0.6, Math.min(0.6, vx));
    vy = Math.max(-0.6, Math.min(0.6, vy));

    x += vx;
    y += vy;

    // rebond sur les bords
    if (x < 5 || x > 85) vx *= -1;
    if (y < 5 || y > 85) vy *= -1;

    x = Math.max(5, Math.min(85, x));
    y = Math.max(5, Math.min(85, y));

    el.style.left = x + "%";
    el.style.top = y + "%";

    requestAnimationFrame(animate);
  }

  animate();
}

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