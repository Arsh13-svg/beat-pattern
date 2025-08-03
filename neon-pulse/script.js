let buttonColors = ["pink", "teal", "orange", "violet"];
let gamePattern = [];
let userClickedPattern = [];

let started = false;
let level = 0;
let highScore = 0;
let speedMode = false;
let glitchForgive = false;
let mistakeAllowed = false;

document.addEventListener("keydown", () => {
  if (!started) {
    resetGame();
    nextSequence();
    started = true;
  }
});

document.getElementById("speedToggle").addEventListener("change", e => {
  speedMode = e.target.checked;
});

document.getElementById("glitchToggle").addEventListener("change", e => {
  glitchForgive = e.target.checked;
});

document.querySelectorAll(".neon-button").forEach(btn => {
  btn.addEventListener("click", function () {
    const userChosenColor = this.id;
    userClickedPattern.push(userChosenColor);
    playSound(userChosenColor);
    animatePress(userChosenColor);
    animateStreak(userChosenColor);
    checkAnswer(userClickedPattern.length - 1);
  });
});

function nextSequence() {
  userClickedPattern = [];
  level++;
  updateTitle();

  if (level > 10 && speedMode) {
    tempo = 300;
  }

  const nextColor = buttonColors[Math.floor(Math.random() * 4)];
  gamePattern.push(nextColor);

  setTimeout(() => {
    playSound(nextColor);
    animatePress(nextColor);
    animateStreak(nextColor);
  }, 400);
}

function checkAnswer(currentLevel) {
  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(nextSequence, speedMode ? 400 : 1000);
    }
  } else {
    if (glitchForgive && !mistakeAllowed) {
      mistakeAllowed = true;
      userClickedPattern.pop(); // Give chance again
      flashWarning();
    } else {
      playSound("wrong");
      document.body.classList.add("game-over");
      document.getElementById("level-title").textContent = "Game Over, Press Any Key to Restart";
      setTimeout(() => document.body.classList.remove("game-over"), 200);
      updateHighScore();
      startOver();
    }
  }
}

function updateTitle() {
  if (level === 1) {
    document.getElementById("level-title").textContent = "Training: Follow the light";
  } else {
    document.getElementById("level-title").textContent = `Level ${level}`;
  }
}

function resetGame() {
  level = 0;
  gamePattern = [];
  started = true;
  mistakeAllowed = false;
  document.getElementById("level-title").textContent = "Get Ready...";
}

function startOver() {
  level = 0;
  gamePattern = [];
  started = false;
  mistakeAllowed = false;
}

function updateHighScore() {
  if (level > highScore) {
    highScore = level;
    document.getElementById("high-score").textContent = `High Score: ${highScore}`;
  }
}

function flashWarning() {
  document.body.style.background = "#221100";
  setTimeout(() => document.body.style.background = "#000814", 300);
}

function playSound(name) {
  const audio = new Audio(`sounds/${name}.mp3`);
  audio.play();
  pulseBackground();
}

function animatePress(color) {
  const btn = document.getElementById(color);
  btn.classList.add("pressed");
  setTimeout(() => btn.classList.remove("pressed"), 150);
}

function animateStreak(color) {
  const btn = document.getElementById(color);
  btn.classList.add("streak");
  setTimeout(() => btn.classList.remove("streak"), 300);
}

function pulseBackground() {
  document.body.style.background = "#001133";
  setTimeout(() => {
    document.body.style.background = "#000814";
  }, 150);
}