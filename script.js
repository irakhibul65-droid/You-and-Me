"use strict";

const reasons = [
  "তোমাৰ হাঁহিটোৱে মোৰ দিনটোকো উজলাই তোলে।",
  "তোমাৰ কোমল মনটোৱে আনৰ দুখো বুজি পায়—এই গুণটো বৰ মূল্যৱান।",
  "আজি সকলো কাম সম্পূৰ্ণ নহ'লেও, তুমি কৰা চেষ্টাখিনিয়েই গৌৰৱৰ কথা।",
  "জিৰণি লোৱাটো থমকি ৰোৱা নহয়; নিজকে পুনৰ শক্তি দিয়াৰ উপায়।",
  "এটা পৰীক্ষাৰ ফলত তোমাৰ জ্ঞান, পৰিশ্ৰম বা ভৱিষ্যৎ নিৰ্ধাৰিত নহয়।",
  "সপোনৰ দিশে যোৱা তোমাৰ প্ৰতিটো সৰু খোজৰো অৰ্থ আছে।",
  "তোমাৰ যত্নশীল হাত দুখনে এদিন বহুজনক সাহস আৰু আৰাম দিব।",
  "কোনো ভুলেই তোমাৰ মূল্য কমাব নোৱাৰে; ভুলৰ পৰাই নতুন কথা শিকা যায়।",
  "ভাগৰি পৰিলেও আগবাঢ়ি যোৱাৰ বাট শেষ হৈ নাযায়।",
  "তোমাৰ উপস্থিতিয়ে আপোন মানুহৰ মনত উমাল অনুভৱ জগায়।",
  "এটা বেয়া দিন আহিলেও জীৱনৰ বাকী দিনবোৰ তাৰ দৰে নহয়।",
  "তুমি এতিয়াও শিকি আছা, আৰু প্ৰতিদিনে অলপকৈ বাঢ়ি উঠিছা।",
  "নিজকে আনৰ লগত তুলনা নকৰিবা; তোমাৰ বাটটো তোমাৰ নিজৰ।",
  "তুমি মৰম পোৱাৰ যোগ্য—বিশেষকৈ নিজৰ পৰাও।",
  "তোমাৰ সৰু সৰু জয়বোৰো ডাঙৰকৈ উদযাপন কৰাৰ যোগ্য।",
  "মনটো গধুৰ হ'লে নিজৰ লগত মৰমেৰে কথা পাতিবা।",
  "কাইলৈ নতুনকৈ আৰম্ভ কৰাৰ আৰু এটা সুযোগ আহিব।",
  "কঠিন সময়ে তোমাৰ সাহসৰ পৰিমাপ কৰিব নোৱাৰে; ই মাথোঁ জীৱনৰ এটা অধ্যায়।",
  "তোমাৰ মনৰ মৰমে পৃথিৱীখনক অলপ কোমল আৰু ধুনীয়া কৰে।",
  "তুমি নিজে ভবাতকৈও অধিক শক্তি তোমাৰ ভিতৰত আছে।",
  "সপোনৰ পিছত পুনৰ খোজ দিবলৈ কেতিয়াও দেৰি নহয়।",
  "আনৰ যত্ন লোৱাৰ দৰে নিজৰ যত্ন লোৱাও সমানেই প্ৰয়োজনীয়।",
  "তুমি যিদৰে আছা, সেইদৰেই যথেষ্ট—তোমাক কাকো অনুকৰণ কৰিব নালাগে।",
  "মোৰ আটাইতকৈ প্ৰিয় দৃশ্যবোৰৰ এটা হ'ল তোমাৰ সৰল হাঁহিটো।"
];

const gameMessages = [
  "তুমি সাহসেৰে আগবাঢ়িছা!",
  "তোমাৰ হাঁহিটো বৰ মৰমলগা!",
  "তোমাৰ সপোনবোৰে তোমাৰ বাবে বাট চাই আছে!",
  "আজি নিজৰ ওপৰত গৌৰৱ কৰা!",
  "তোমাৰ মৰমে পৃথিৱীখন ধুনীয়া কৰে!",
  "তুমি পাৰিবা, মৰমৰ!"
];

const hugButton = document.querySelector("#hug-button");
const hugMessage = document.querySelector("#hug-message");
const hugBear = document.querySelector(".hug-bear");
const reasonButton = document.querySelector("#reason-button");
const reasonMessage = document.querySelector("#reason-message");
const gameButton = document.querySelector("#game-button");
const gameField = document.querySelector("#game-field");
const gameWelcome = document.querySelector("#game-welcome");
const gameMessage = document.querySelector("#game-message");
const scoreDisplay = document.querySelector("#score");
const timerDisplay = document.querySelector("#timer");
const surpriseButton = document.querySelector("#surprise-button");
const surpriseNote = document.querySelector("#surprise-note");
const secretForm = document.querySelector("#secret-form");
const secretFront = document.querySelector("#secret-front");
const secretPassword = document.querySelector("#secret-password");
const secretError = document.querySelector("#secret-error");
const secretContent = document.querySelector("#secret-content");

let previousReason = -1;
let score = 0;
let remaining = 20;
let gameTimer = null;
let heartSpawner = null;
let gameRunning = false;
let hugAnimationTimer = null;
const secretPassphrase = "my hubby i love you";
const assameseDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function toAssameseDigits(value) {
  return String(value).replace(/\d/g, (digit) => assameseDigits[Number(digit)]);
}

hugButton.addEventListener("click", () => {
  hugMessage.textContent = "এই লোৱা, এটা ডাঙৰ উমাল আলিংগন! তুমি অকলশৰীয়া নহয়—মোৰ মৰম সদায় তোমাৰ সৈতে আছে। 💗";
  hugMessage.classList.add("is-visible");
  hugButton.textContent = "আৰু এটা আলিংগন লোৱা 🤗";
  window.clearTimeout(hugAnimationTimer);
  hugBear.classList.remove("is-hugging");
  void hugBear.offsetWidth;
  hugBear.classList.add("is-hugging");
  hugAnimationTimer = window.setTimeout(() => hugBear.classList.remove("is-hugging"), 900);
});

reasonButton.addEventListener("click", () => {
  let nextReason = Math.floor(Math.random() * reasons.length);
  if (reasons.length > 1 && nextReason === previousReason) {
    nextReason = (nextReason + 1 + Math.floor(Math.random() * (reasons.length - 1))) % reasons.length;
  }
  previousReason = nextReason;
  reasonMessage.style.opacity = "0";
  window.setTimeout(() => {
    reasonMessage.textContent = reasons[nextReason];
    reasonMessage.style.opacity = "1";
  }, 140);
});

surpriseButton.addEventListener("click", () => {
  const isExpanded = surpriseButton.getAttribute("aria-expanded") === "true";
  surpriseButton.setAttribute("aria-expanded", String(!isExpanded));
  surpriseNote.hidden = isExpanded;
  surpriseButton.textContent = isExpanded
    ? "তোমাৰ বাবে শেষৰ চমকটো খুলি চোৱা 🎁"
    : "চমকটো আকৌ এবাৰ পঢ়োঁ 💌";
});

secretForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (secretPassword.value !== secretPassphrase) {
    secretError.textContent = "পাছৱৰ্ডটো মিলি যোৱা নাই। সৰু ইংগিতটো চাই আকৌ চেষ্টা কৰা 💗";
    secretPassword.select();
    return;
  }

  secretError.textContent = "";
  secretFront.hidden = true;
  secretContent.hidden = false;
  secretContent.setAttribute("tabindex", "-1");
  secretContent.focus();
});

function clearGameHearts() {
  gameField.querySelectorAll(".falling-heart, .game-message-pop").forEach((item) => item.remove());
}

function endGame() {
  gameRunning = false;
  window.clearInterval(gameTimer);
  window.clearInterval(heartSpawner);
  clearGameHearts();
  gameWelcome.classList.remove("is-hidden");
  gameMessage.textContent = `তুমি ${toAssameseDigits(score)}টা মৰমৰ হৃদয় ধৰিলা! তোমাৰ দিনটো হাঁহিৰে ভৰি পৰক। 💗`;
  gameButton.textContent = "আকৌ খেলোঁ 🌸";
}

function spawnHeart() {
  if (!gameRunning) return;
  const heart = document.createElement("button");
  heart.type = "button";
  heart.className = "falling-heart";
  heart.textContent = Math.random() > 0.6 ? "💗" : "♥";
  heart.setAttribute("aria-label", "মৰমৰ হৃদয়টো ধৰা");
  heart.style.left = `${4 + Math.random() * 88}%`;
  heart.style.top = "-55px";
  heart.style.setProperty("--fall-duration", `${3.2 + Math.random() * 1.7}s`);
  heart.addEventListener("click", () => {
    if (!gameRunning) return;
    score += 1;
    scoreDisplay.textContent = toAssameseDigits(score);
    const message = document.createElement("span");
    message.className = "game-message-pop";
    message.textContent = gameMessages[Math.floor(Math.random() * gameMessages.length)];
    message.style.left = heart.style.left;
    message.style.top = `${Math.max(14, heart.offsetTop)}px`;
    gameField.append(message);
    heart.remove();
    window.setTimeout(() => message.remove(), 1150);
  }, { once: true });
  heart.addEventListener("animationend", () => heart.remove(), { once: true });
  gameField.append(heart);
}

function startGame() {
  if (gameRunning) return;
  gameRunning = true;
  score = 0;
  remaining = 20;
  scoreDisplay.textContent = "০";
  timerDisplay.textContent = "২০";
  gameMessage.textContent = "হৃদয় ধৰোঁ আহা! প্ৰতিটো হৃদয়তে আছে তোমাৰ বাবে এটা মৰমৰ কথা।";
  gameButton.textContent = "খেল চলি আছে…";
  gameButton.disabled = true;
  gameWelcome.classList.add("is-hidden");
  clearGameHearts();
  spawnHeart();
  heartSpawner = window.setInterval(spawnHeart, 720);
  gameTimer = window.setInterval(() => {
    if (!gameRunning) return;
    remaining -= 1;
    timerDisplay.textContent = toAssameseDigits(remaining);
    if (remaining <= 0) {
      endGame();
      gameButton.disabled = false;
    }
  }, 1000);
}

gameButton.addEventListener("click", startGame);

window.addEventListener("pagehide", () => {
  window.clearInterval(gameTimer);
  window.clearInterval(heartSpawner);
});
