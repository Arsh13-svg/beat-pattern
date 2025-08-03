const buttonColors = ["red", "green", "blue", "yellow"];
let gamePattern = [];
let userClickedPattern = [];
let started = false;
let level = 0;

document.addEventListener("keydown", startGame);
document.addEventListener("click", startGame);

function startGame() {
  if (!started) {
    document.getElementById("level-title").textContent = "Level " + level;
    nextSequence();
    started = true;
    document.removeEventListener("keydown", startGame);
    document.removeEventListener("click", startGame);
  }
}

function nextSequence() {
  userClickedPattern = [];
  level++;
  document.getElementById("level-title").textContent = "Level " + level;

  playSound("level-up");

  const randomColor = buttonColors[Math.floor(Math.random() * 4)];
  gamePattern.push(randomColor);

  setTimeout(() => {
    playSound(randomColor);
    animatePress(randomColor);
  }, 500);
}

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", function () {
    const userColor = this.id;
    userClickedPattern.push(userColor);

    playSound(userColor);
    animatePress(userColor);
    checkAnswer(userClickedPattern.length - 1);
  });
});

function checkAnswer(currentLevel) {
  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(nextSequence, 1000);
    }
  } else {
    playSound("wrong");
    document.body.classList.add("game-over");
    document.getElementById("level-title").textContent = "💀 Game Over — Press Any Key To Restart";
    setTimeout(() => document.body.classList.remove("game-over"), 200);
    resetGame();
  }
}

function resetGame() {
  level = 0;
  gamePattern = [];
  started = false;


  setTimeout(() => {
    document.addEventListener("keydown", startGame);
    document.addEventListener("click", startGame);
  }, 500);
}

function playSound(name) {
  const audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}

function animatePress(color) {
  const btn = document.getElementById(color);
  btn.classList.add("flash");
  setTimeout(() => btn.classList.remove("flash"), 150);
}

// NEW: toggle how-to-play box
function toggleHowToPlay(event) {
    event.stopPropagation(); // prevents it from starting the game
  const box = document.getElementById("howToPlay"); 
  box.style.display = box.style.display === "block" ? "none" : "block";
}

// After player finishes level or game
function onGameComplete(realmKey) {
  localStorage.setItem(`${realmKey}-completed`, "true");
}

// Call when the game is complete for that realm
onGameComplete("echo-void"); // ← Change for each realm
