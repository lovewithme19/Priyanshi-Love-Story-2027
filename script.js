
/* SCENE NAVIGATION */
let currentScene = 0;
const totalScenes = 10;

function showScene(number) {
  if (number < 0 || number >= totalScenes) return;

  document.querySelectorAll(".scene").forEach(scene => {
    scene.classList.remove("active");
  });

  const target = document.getElementById("scene" + number);
  if (!target) return;

  target.classList.add("active");
  currentScene = number;

  document.getElementById("progressBar").style.width =
    ((number + 1) / totalScenes * 100) + "%";

  window.scrollTo(0, 0);
}

function nextScene() {
  if (currentScene < totalScenes - 1) {
    showScene(currentScene + 1);
  }
}

function previousScene() {
  if (currentScene > 0) {
    showScene(currentScene - 1);
  }
}

/* START STORY AND MUSIC */
function startStory() {
  showScene(1);

  const music = document.getElementById("music");
  const button = document.getElementById("musicToggle");

  music.volume = 0.45;

  music.play().then(() => {
    button.textContent = "♫ Music ON";
  }).catch(() => {
    button.textContent = "♫ Play Music";
  });
}


/* OUR ROMANTIC PLAYLIST ❤️ */

const songs = [
  { name: "Agar Tum Saath Ho", file: "agar-tum-saath-ho.mp3" },
  { name: "Apna Bana Le", file: "apna-bana-le.mp3" },
  { name: "Enna Sona", file: "enna-sona.mp3" },
  { name: "Hawayein", file: "hawayein.mp3" },
  { name: "Heeriye", file: "heeriye.mp3" },
  { name: "Ishq Tera", file: "ishq-tera.mp3" },
  { name: "Jogi", file: "jogi.mp3" },
  { name: "Kaun Tujhe", file: "kaun-tujhe.mp3" },
  { name: "Kesariya", file: "Kesariya.mp3" },
  { name: "Main Teri Ho Gayi", file: "main-teri-ho-gai.mp3" },
  { name: "O Maahi", file: "O-Maahi.mp3" },
  { name: "Raataan Lambiyan", file: "Raataan-Lambiyan.mp3" },
  { name: "Romantic Music", file: "romantic-music.mp3" },
  { name: "Romantics Music", file: "romantics-music.mp3" },
  { name: "Saiyaara", file: "saiyaara-track.mp3" },
  { name: "Indian Love Music", file: "sonican-indian-love-music.mp3" },
  { name: "Tera Hone Laga Hoon", file: "tera-hone-laga-hoon.mp3" },
  { name: "Tere Sang Yaara", file: "tere-sang-yaara.mp3" },
  { name: "Tum Se Hi", file: "tum-se-hi.mp3" },
  { name: "Vaaste", file: "Vaaste-jaa-bhi-tu.mp3" }
];

let currentSongIndex = 0;

const music = document.getElementById("music");
const musicButton = document.getElementById("musicToggle");
const songName = document.getElementById("songName");

function loadSong(index) {
  currentSongIndex = (index + songs.length) % songs.length;

  music.src = "assets/music/" + songs[currentSongIndex].file;
  songName.textContent = songs[currentSongIndex].name;

  music.load();
}

function playSong() {
  loadSong(currentSongIndex);

  music.play().then(() => {
    musicButton.textContent = "♫ Music ON";
  }).catch(() => {
    musicButton.textContent = "♫ Tap to Play";
  });
}

function toggleMusic() {
  if (music.paused) {
    if (!music.src) {
      loadSong(currentSongIndex);
    }

    music.play().then(() => {
      musicButton.textContent = "♫ Music ON";
    }).catch(() => {
      musicButton.textContent = "♫ Tap to Play";
    });

  } else {
    music.pause();
    musicButton.textContent = "♫ Music OFF";
  }
}

function nextSong() {
  currentSongIndex++;
  playSong();
}

function previousSong() {
  currentSongIndex--;
  playSong();
}

// Automatically play the next song when current song ends
music.addEventListener("ended", nextSong);

// Load the first song when website opens
loadSong(currentSongIndex);

/* PHOTO GALLERY */
let photos = [];
let photoIndex = 0;

const photoInput = document.getElementById("photoInput");

if (photoInput) {
  photoInput.addEventListener("change", function(event) {
    photos.forEach(url => URL.revokeObjectURL(url));

    photos = Array.from(event.target.files)
      .filter(file => file.type.startsWith("image/"))
      .slice(0, 10)
      .map(file => URL.createObjectURL(file));

    photoIndex = 0;
    displayPhoto();
  });
}

function displayPhoto() {
  const gallery = document.getElementById("gallery");
  const count = document.getElementById("photoCount");

  if (!gallery || !count) return;

  gallery.innerHTML = "";

  if (photos.length === 0) {
    gallery.innerHTML =
      '<div class="photo-placeholder">Your beautiful memories will appear here ♡</div>';

    count.textContent = "0 / 0";
    return;
  }

  const image = document.createElement("img");
  image.src = photos[photoIndex];
  image.alt = "Priyanshi's selected photo";

  gallery.appendChild(image);

  count.textContent =
    (photoIndex + 1) + " / " + photos.length;
}

function changePhoto(direction) {
  if (!photos.length) return;

  photoIndex =
    (photoIndex + direction + photos.length) % photos.length;

  displayPhoto();
}

/* ORIGINAL SHAYARI */
const shayaris = [
  "Teri muskurahat se meri subah hoti hai,\nTeri khushi se meri har shaam hoti hai,\nTu rahe paas ya door mujhse,\nMeri har dhadkan mein teri hi baat hoti hai. ❤️",

  "Na saamne dekha, na haathon mein haath aaya,\nPhir bhi tumne dil mein apna ghar banaya,\nSnapchat se shuru hui ye chhoti si kahani,\nAb tumhare saath likhni hai zindagi ki kahani. 💗",

  "Teri smile meri favourite story hai,\nTeri khushi meri sabse badi glory hai,\nBas yunhi hasti rehna meri jaan,\nTeri hasi hi meri duniya ki beauty hai. 🌹",

  "Abhi mulaqat baaki hai, abhi kuch khwaab baaki hain,\nTere saath chalne ke kitne hi raaste baaki hain,\nEk din milenge hum muskura kar,\nAbhi toh dil ke kitne ehsaas baaki hain. ✨",

  "Har naya saal tere naam kar doon,\nApni har khushi tere naam kar doon,\nBas ek baar keh do saath rahogi,\nMain apni har subah tere naam kar doon. ❤️",

  "Na chaand chahiye, na sitaaron ki farmaish hai,\nMujhe bas teri muskurahat ki khwahish hai,\nTu khush rahe hamesha meri jaan,\nMeri har dua mein bas teri numaish hai. 💕",

  "Faasle hain magar dil door nahi,\nTere bina mera koi suroor nahi,\nEk din milenge zaroor hum,\nYe khwaab mera koi majboor nahi. 💌",

  "2027 ka har din khaas ho,\nTere chehre par hamesha muskaan ho,\nMain rahoon ya na rahoon paas har pal,\nMeri dua mein tera hi naam ho. ❤️"
];

let shayariIndex = 0;

function displayShayari() {
  const text = document.getElementById("shayariText");
  const number = document.getElementById("shayariNumber");

  if (!text || !number) return;

  text.textContent = shayaris[shayariIndex];
  number.textContent =
    "Shayari " + (shayariIndex + 1) + " of " + shayaris.length;
}

function nextShayari() {
  shayariIndex = (shayariIndex + 1) % shayaris.length;
  displayShayari();
}

displayShayari();

/* SIX PROPOSALS */
const proposals = [
  "Babu, tum meri zindagi ka ek bahut khoobsurat hissa ban gayi ho. Kya tum hamesha meri khushi ka hissa banogi? ❤️",

  "Agar meri life ek film hoti, toh meri favourite actress aur meri happy ending dono tum hoti. Will you be mine? 🎬",

  "Meri jaan, tumhari smile dekhkar mera din ban jaata hai. Kya aise hi hamesha muskurati rahogi mere saath? 🥰",

  "Main perfect nahi hoon, lekin tumhe respect, care aur pyaar dene ki poori koshish karunga. Kya hum saath mein apna kal likhenge? 🌹",

  "Meri 2027 ki wish koi gift nahi, bas tumhari khushi aur tumhara saath hai. Happy New Year, Babu! ✨",

  "Ek din tumhare saamne khade hokar, tumhara haath pakadkar, yehi sawaal poochna chahta hoon... Will you choose me, today and always? 💍"
];

function showProposal(index) {
  const message = document.getElementById("proposalMessage");

  if (!message || !proposals[index]) return;

  message.textContent = proposals[index];
}


/* GRAND ROMANTIC FIREWORKS */
function celebrate() {
  const area = document.getElementById("fireworks");

  if (!area) return;

  area.innerHTML = "";

  const symbols = ["❤", "✨", "💗", "✦", "🌹", "★", "💕"];
  const colors = ["#ffd700", "#ff69b4", "#ff3366", "#ffffff", "#c084fc"];

  // Multiple fireworks bursts
  for (let burst = 0; burst < 7; burst++) {
    const centerX = 10 + Math.random() * 80;
    const centerY = 15 + Math.random() * 65;

    for (let i = 0; i < 24; i++) {
      const spark = document.createElement("span");
      spark.className = "grand-spark";

      const angle = (Math.PI * 2 * i) / 24;
      const distance = 60 + Math.random() * 100;

      spark.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      spark.style.left = centerX + "%";
      spark.style.top = centerY + "%";
      spark.style.setProperty("--x", Math.cos(angle) * distance + "px");
      spark.style.setProperty("--y", Math.sin(angle) * distance + "px");
      spark.style.color =
        colors[Math.floor(Math.random() * colors.length)];

      spark.style.animationDelay = Math.random() * 0.5 + "s";

      area.appendChild(spark);

      setTimeout(() => spark.remove(), 3000);
    }
  }

  // Falling romantic confetti
  for (let i = 0; i < 65; i++) {
    const confetti = document.createElement("span");
    confetti.className = "love-confetti";
    confetti.textContent = ["❤", "✦", "✨", "💕"][i % 4];

    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.animationDelay = Math.random() * 2 + "s";
    confetti.style.color =
      colors[Math.floor(Math.random() * colors.length)];

    area.appendChild(confetti);

    setTimeout(() => confetti.remove(), 5000);
  }
}

/* FINAL LOVE PROPOSAL */
function acceptProposal() {
  const message = document.getElementById("yesMessage");
  if (!message) return;

  message.innerHTML = `
    💖 YAYYYY BABU! 💖<br><br>
    Tumne mera dil khush kar diya, meri jaan! 🥹❤️<br>
    Main wada karta hoon ki hamesha tumhari care,
    respect aur khushi ka khayal rakhunga.<br><br>
    I LOVE YOU PRIYANSHI! 💍🌹<br>
    FOREVER YOURS — ANKIT ❤️
  `;

  celebrate();
}

/* RESTART STORY */
function restartStory() {
  showScene(0);
}

function openLoveGate() {
  const gate = document.getElementById("loveGate");

  gate.classList.add("open");
createRomanticParticles();
  setTimeout(() => {
    gate.classList.add("hidden");
  }, 2200);
}

function createRomanticParticles() {
  const symbols = ["🌹", "✨", "💛", "🌸", "⭐"];

  for (let i = 0; i < 65; i++) {
    setTimeout(() => {
      const particle = document.createElement("span");

      particle.className = "romantic-particle";
      particle.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      particle.style.left = Math.random() * 100 + "vw";
      particle.style.fontSize = (14 + Math.random() * 20) + "px";
      particle.style.animationDuration = (4 + Math.random() * 5) + "s";

      document.body.appendChild(particle);

      setTimeout(() => {
        particle.remove();
      }, 9500);
    }, i * 100);
  }
}
