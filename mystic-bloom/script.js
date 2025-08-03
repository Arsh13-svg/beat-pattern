



let buttonColors = ["pastel-pink", "pastel-mint", "pastel-lavender", "pastel-blue"];
let gamePattern = [];
let userClickedPattern = [];

let started = false;
let level = 0;
let zenMode = false;
let trainingMode = true;
let comboLayer = 0;

const soundMap = {
  "pastel-pink": "pink",
  "pastel-mint": "mint",
  "pastel-lavender": "lavender",
  "pastel-blue": "blue"
};

document.addEventListener("keydown", () => {
  if (!started) {
    startGame();
  }
});

// 🔄 Zen Toggle (only if you have it in HTML)
const zenToggle = document.getElementById("zenToggle");
if (zenToggle) {
  zenToggle.addEventListener("change", (e) => {
    zenMode = e.target.checked;
  });
}

document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const userChosenColor = this.id;
    userClickedPattern.push(userChosenColor);
    playSound(userChosenColor);
    animatePress(userChosenColor);

    if (trainingMode && level <= 3) {
      showHint();
    }

    checkAnswer(userClickedPattern.length - 1);
  });
});

function startGame() {
  gamePattern = [];
  userClickedPattern = [];
  level = 0;
  comboLayer = 0;
  trainingMode = true;
  started = true;
  nextSequence();
}

function nextSequence() {
  userClickedPattern = [];
  level++;
  document.getElementById("level-title").textContent = `Level ${level}`;

  if (level > 3) trainingMode = false;

  const randomColor = buttonColors[Math.floor(Math.random() * 4)];
  gamePattern.push(randomColor);

  setTimeout(() => {
    playSound(randomColor);
    animatePress(randomColor);
  }, 600);

  // If you have a combo sound file (e.g., combo.mp3), use this:
  /*
  if (level % 5 === 0 && comboLayer < 3) {
    comboLayer++;
    const comboAudio = new Audio("sounds/combo.mp3");
    comboAudio.play();
  }
  */
}

function checkAnswer(currentLevel) {
  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(() => nextSequence(), 1000);
    }
  } else {
    if (zenMode) {
      userClickedPattern = [];
      document.getElementById("level-title").textContent = `Zen Mode — Level ${level}`;
    } else {
      playSound("wrong");
      document.body.classList.add("game-over");
      document.getElementById("level-title").textContent = "Game Over, Press A Key to Restart";
      setTimeout(() => document.body.classList.remove("game-over"), 200);
      startOver();
    }
  }
}

function playSound(name) {
  const mappedName = soundMap[name] || name;
  const audio = new Audio(`sounds/${mappedName}.mp3`);
  audio.play();
}

function animatePress(color) {
  const btn = document.getElementById(color);
  btn.classList.add("pressed", "bloom-trail");
  setTimeout(() => {
    btn.classList.remove("pressed", "bloom-trail");
  }, 200);
}

function showHint() {
  const nextHint = gamePattern[userClickedPattern.length];
  if (nextHint) {
    setTimeout(() => {
      animatePress(nextHint);
      playSound(nextHint);
    }, 300);
  }
}

function startOver() {
  level = 0;
  gamePattern = [];
  started = false;
}

// OPTIONAL: Save progress
function onGameComplete(realmKey) {
  localStorage.setItem(`${realmKey}-completed`, "true");
}

