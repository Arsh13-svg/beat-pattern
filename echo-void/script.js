const buttonColors = ["red", "green", "blue", "yellow"];
let gamePattern = [];
let userClickedPattern = [];
let started = false;
let level = 0;

const colorToTone = {
  red: "tone1",
  green: "tone2",
  blue: "tone3",
  yellow: "tone4",
  wrong: "wrong"
};


// Start Game
function startGame() {
  if (!started) {
    document.getElementById("level-title").textContent = "Level " + level;
    nextSequence();
    started = true;
    document.removeEventListener("keydown", startGame);
    document.removeEventListener("click", startGame);
  }
}

// Prevent start from How to Play
function allowStart(e) {
  if (!e.target.closest(".instruction-button")) {
    startGame();
  }
}

// Listeners
if (!started) {
  document.addEventListener("keydown", startGame);
  document.addEventListener("click", startGame);
}

// Toggle Instructions
function toggleHowToPlay(event) {
  event.stopPropagation();
  const box = document.getElementById("howToPlay");
  box.style.display = box.style.display === "block" ? "none" : "block";
}

// Sequence Logic
function nextSequence() {
  userClickedPattern = [];
  level++;
  document.getElementById("level-title").textContent = "Level " + level;

  const randomColor = buttonColors[Math.floor(Math.random() * 4)];
  gamePattern.push(randomColor);

  setTimeout(() => {
    playSound(randomColor);
    animatePress(randomColor);
  }, 400);
}

// Click Event
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", function () {
    const userColor = this.id;
    userClickedPattern.push(userColor);
    playSound(userColor);
    animatePress(userColor);
    checkAnswer(userClickedPattern.length - 1);
  });
});

// Answer Check
function checkAnswer(currentLevel) {
  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(nextSequence, 1000);
    }
  } else {
    playSound("wrong");
    document.body.classList.add("game-over");
    document.getElementById("level-title").textContent = "Game Over. Press Any Key to Restart";
    setTimeout(() => document.body.classList.remove("game-over"), 200);
    resetGame();
  }
}

// Reset Game
function resetGame() {
  level = 0;
  gamePattern = [];
  started = false;


  setTimeout(() => {
    document.addEventListener("keydown", startGame);
    document.addEventListener("click", startGame);
  }, 500);
}

// Sound Function
function playSound(name) {
  if (name !== "level-up") { 
    const audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
  }
}

// Animation
function animatePress(color) {
  const btn = document.getElementById(color);
  btn.classList.add("flash");
  setTimeout(() => btn.classList.remove("flash"), 150);
}

//
// STARFIELD BACKGROUND 🌌
//
window.addEventListener("load", () => {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const stars = [];
  const STAR_COUNT = 80;
  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 0.4 + 0.2,
      glow: Math.random() * 20 + 10,
    });
  }

  function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.glow);
      glow.addColorStop(0, "rgba(127,255,212,0.4)"); // Sci-fi teal
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fill();

      s.y += s.speed;
      if (s.y > canvas.height) {
        s.y = 0;
        s.x = Math.random() * canvas.width;
      }
    }
    requestAnimationFrame(animateStars);
  }

  animateStars();
});


// After player finishes level or game
function onGameComplete(realmKey) {
  localStorage.setItem(`${realmKey}-completed`, "true");
}

// Call when the game is complete for that realm
onGameComplete("glitch-grid"); // ← Change for each realm
