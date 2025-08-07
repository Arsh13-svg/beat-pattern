
let buttonColors = ["pink", "teal", "orange", "violet"];
let gamePattern = [];
let userClickedPattern = [];

let started = false;
let level = 0;
let highScore = 0;

// Toggle-based settings
let speedMode = false;
let glitchForgive = false;
let mistakeAllowed = false;
let tempo = 1000; // default tempo in milliseconds



// Event Listeners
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

// Main sequence logic
function nextSequence() {
  userClickedPattern = [];
  level++;
  updateTitle();

  tempo = speedMode ? 400 : 1000;

  const nextColor = buttonColors[Math.floor(Math.random() * 4)];
  gamePattern.push(nextColor);

  setTimeout(() => {
    if (glitchForgive && Math.random() < 0.3) {
      triggerVisualGlitch(nextColor);
    }
    playSound(nextColor);
    animatePress(nextColor);
    animateStreak(nextColor);
  }, tempo / 2);
}

function checkAnswer(currentLevel) {
  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(nextSequence, tempo);
    }
  } else {
    if (glitchForgive && !mistakeAllowed) {
      mistakeAllowed = true;
      userClickedPattern.pop();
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
    document.getElementById("level-title").textContent = `Level ${level} ${speedMode ? "⚡" : ""}${glitchForgive ? " 🌀" : ""}`;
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
    if (document.getElementById("high-score")) {
      document.getElementById("high-score").textContent = `High Score: ${highScore}`;
    }
  }
}

function flashWarning() {
  if (glitchForgive) {
    document.body.style.background = "#110022";
    setTimeout(() => document.body.style.background = "#000814", 200);
  } else {
    document.body.style.background = "#221100";
    setTimeout(() => document.body.style.background = "#000814", 300);
  }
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

function triggerVisualGlitch(color) {
  const btn = document.getElementById(color);
  const glitchColors = ["#ff00ff", "#00ffff", "#ffff00"];
  const originalBoxShadow = btn.style.boxShadow;
  const originalBG = btn.style.backgroundColor;

  let count = 0;
  const glitchInterval = setInterval(() => {
    const randColor = glitchColors[Math.floor(Math.random() * glitchColors.length)];
    btn.style.backgroundColor = randColor;
    btn.style.boxShadow = `0 0 20px ${randColor}, 0 0 40px ${randColor}`;
    count++;

    if (count > 3) {
      clearInterval(glitchInterval);
      btn.style.backgroundColor = "";
      btn.style.boxShadow = "";
    }
  }, 100);
}


function playPattern() {
  let delay = 0;
  userClickedPattern = [];

  gamePattern.forEach((btn, index) => {
    // Random glitch delay between -100 to +100 ms (if glitch mode is on)
    const jitter = glitchForgive ? Math.floor(Math.random() * 201) - 100 : 0;
    delay += tempo + jitter;

    setTimeout(() => {
      if (glitchForgive && Math.random() < 0.2) {
        // 20% chance: flash wrong button as distraction
        const fakeBtn = buttonColors[Math.floor(Math.random() * buttonColors.length)];
        if (fakeBtn !== btn) {
          flashFakeButton(fakeBtn);
        }
      }

      if (glitchForgive && Math.random() < 0.3) {
        // 30% chance: show glitch color flash before real button
        triggerVisualGlitch(btn);
        setTimeout(() => {
          flashButton(btn);
          playSound(btn);
        }, 80); // glitch flicker delay
      } else {
        flashButton(btn);
        playSound(btn);
      }

    }, delay);
  });

  setTimeout(() => {
    acceptingInput = true;
  }, delay + tempo);
}



function flashFakeButton(button) {
  const btn = document.getElementById(button);
  btn.classList.add("glitch-fake");
  setTimeout(() => {
    btn.classList.remove("glitch-fake");
  }, 150);
}


