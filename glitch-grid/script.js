let buttonColors = ["hot-pink", "electric-blue", "purple-glitch", "orange-glitch"];
let gamePattern = [];
let userClickedPattern = [];
let started = false;
let level = 0;

document.addEventListener("keydown", function () {
  if (!started) {
    document.getElementById("level-title").textContent = "Level " + level;
    nextSequence();
    started = true;
  }
});

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", function () {
    let userChosenColor = this.id;
    userClickedPattern.push(userChosenColor);
    playSound(userChosenColor);
    animatePress(userChosenColor);
    checkAnswer(userClickedPattern.length - 1);
  });
});

function nextSequence() {
  userClickedPattern = [];
  level++;
  document.getElementById("level-title").textContent = "Level " + level;
  let randomNumber = Math.floor(Math.random() * 4);
  let randomChosenColor = buttonColors[randomNumber];
  gamePattern.push(randomChosenColor);

  document.getElementById(randomChosenColor).classList.add("flash");
  setTimeout(() => {
    document.getElementById(randomChosenColor).classList.remove("flash");
  }, 200);

  playSound(randomChosenColor);
}

function playSound(name) {
  let audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}

function animatePress(currentColor) {
  let activeButton = document.getElementById(currentColor);
  activeButton.classList.add("pressed");
  setTimeout(() => {
    activeButton.classList.remove("pressed");
  }, 100);
}

function checkAnswer(currentLevel) {
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(() => {
        nextSequence();
      }, 1000);
    }
  } else {
    playSound("wrong");
    document.body.classList.add("game-over");
    document.getElementById("level-title").textContent = "Game Over, Press Any Key to Restart";

    setTimeout(() => {
      document.body.classList.remove("game-over");
    }, 200);

    startOver();
  }
}

document.getElementById("electric-blue").addEventListener("click", function() {
  document.body.style.backgroundColor = "#00ffff";
});
document.getElementById("hot-pink").addEventListener("click", function() {
  document.body.style.backgroundColor = "#ff00ff";
});
document.getElementById("orange-glitch").addEventListener("click", function() { 
  document.body.style.backgroundColor = "#ffa500";
});
document.getElementById("purple-glitch").addEventListener("click", function() { 
  document.body.style.backgroundColor = "#9d0bf1";
});

function startOver() {
  level = 0;
  gamePattern = [];
  started = false;
}


// After player finishes level or game
function onGameComplete(realmKey) {
  localStorage.setItem(`${realmKey}-completed`, "true");
}

// Call when the game is complete for that realm
onGameComplete("mystic-bloom"); // ← Change for each realm
