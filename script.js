"use strict";

let heartbeatPower = 0.05;
let yesButtonSize = 1;
let noButtonSize = 1;
let noCount = 0;
let play = true;

const MAX_IMAGES = 5;
const yippeeSound = new Audio("yippee.mp3");

const tontonGifs = [
  "https://media.tenor.com/TUVAE2M_wz4AAAAi/chubby-tonton.gif",
  "https://media.tenor.com/pZk_U5JVWzUAAAAi/tonton-friends-tonton.gif",
  "https://media.tenor.com/Jkha__Yjf0oAAAAi/sad-depression.gif",
  "https://media.tenor.com/U0OPHZokzkUAAAAi/what-seriously.gif",
  "https://media.tenor.com/WKXMmSk3JJsAAAAi/chubby-tonton.gif",
  "https://media.tenor.com/ZHWV13jliTAAAAAi/chubby-tonton.gif",
];

const title = document.querySelector(".title");
const btnContainer = document.querySelector(".buttons");
const yesBtn = document.querySelector(".btn-yes");
const noBtn = document.querySelector(".btn-no");
const img = document.querySelector(".img");

// ===== YES CLICK =====
yesBtn.addEventListener("click", () => {
  document.body.classList.remove("gloomy");
  stopRain();

  title.innerHTML = "Yeyyy!!! 💗";
  btnContainer.classList.add("hidden");
  changeImage("yes");

  yippeeSound.currentTime = 0;
  yippeeSound.play();

  createSparkles();
  const heartInterval = setInterval(createHearts, 300);
  setTimeout(() => clearInterval(heartInterval), 10000);
});

// ===== NO CLICK =====
noBtn.addEventListener("click", () => {
  if (!play) return;

  document.body.classList.add("gloomy");
  startRain();

  noCount++;
  const imageIndex = Math.min(noCount, MAX_IMAGES);
  changeImage(imageIndex);
  resizeYesButton();
  shrinkNoButton();
  updateNoButtonText();

  if (noCount === MAX_IMAGES) play = false;
});

// ===== BUTTON LOGIC =====
function resizeYesButton() {
  yesButtonSize *= 1.2;
  heartbeatPower += 0.08;
}

function shrinkNoButton() {
  noButtonSize *= 0.9;
  noBtn.style.transform = `scale(${noButtonSize})`;
}

function updateNoButtonText() {
  const messages = [
    "No",
    "Luh sure?",
    "Geh lumpat ko babaw building",
    "Palukpakan ko rpg",
    "Magiging buang",
    "Ma deado na ako nyan...",
  ];
  noBtn.innerHTML = messages[Math.min(noCount, messages.length - 1)];
}

// ===== IMAGE CHANGE =====
function changeImage(image) {
  img.src =
    image === "yes"
      ? "https://media.tenor.com/ACi1vdjNbpIAAAAi/%EC%9C%A0%ED%83%80-%ED%86%A4%ED%86%A4%ED%94%84%EB%A0%8C%EC%A6%88.gif"
      : tontonGifs[image];
}

// ===== HEARTBEAT LOOP =====
function animateHeartbeat() {
  const beat = 1 + Math.sin(Date.now() * 0.01) * heartbeatPower;
  yesBtn.style.transform = `scale(${yesButtonSize * beat})`;
  requestAnimationFrame(animateHeartbeat);
}
animateHeartbeat();

// ===== FLOATING HEARTS =====
function createHearts() {
  const hearts = document.querySelector(".hearts");
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 2 + "s";

  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}

// ===== SPARKLE EXPLOSION =====
function createSparkles() {
  for (let i = 0; i < 30; i++) {
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");
    sparkle.innerHTML = "✨";

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.fontSize = Math.random() * 20 + 10 + "px";

    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1500);
  }
}

function startRain() {
  const rainContainer = document.querySelector(".rain");
  rainContainer.style.display = "block";

  for (let i = 0; i < 100; i++) {
    const drop = document.createElement("div");
    drop.classList.add("raindrop");
    drop.style.left = Math.random() * 100 + "vw";
    drop.style.animationDuration = Math.random() * 0.5 + 0.5 + "s";
    drop.style.animationDelay = Math.random() * 2 + "s";

    rainContainer.appendChild(drop);
  }
}

function stopRain() {
  const rainContainer = document.querySelector(".rain");
  rainContainer.innerHTML = "";
  rainContainer.style.display = "none";
}
