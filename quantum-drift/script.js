
const button = document.querySelectorAll(".color-btn");
const levelText = document.getElementById("level");
const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("highScore");
const statusText = document.getElementById("statusText");
const startHint = document.getElementById("startHint");

let glitchUsed = false;
let sequence = [];
let playerSequence = [];
let level = 0;
let acceptingInput = false;
let speed = 800;
let maxSpeed = 400;
let reverseRound = false;
let timeFreezeAvailable = true;
let quantumEchoAvailable = true;
let highScore = 0;
let distortionActive = false;
let isClassicMode = false;


const sounds = {
    pink: new Audio("sounds/pink.mp3"),
    green: new Audio("sounds/green.mp3"),
    orange: new Audio("sounds/orange.mp3"),
    lavender: new Audio("sounds/lavender.mp3"),
    error: new Audio("sounds/error.mp3"),
    freeze: new Audio("sounds/freeze.mp3"),
    echo: new Audio("sounds/echo.mp3")
};

const colors = ["pink", "green", "orange", "lavender"];

function playSound(color) {
    if (sounds[color]) {
        sounds[color].currentTime = 0;
        sounds[color].play();
    }
}

function lightUp(color) {
    const button = document.getElementById(color);
    button.classList.add("lit");
    playSound(color);
    setTimeout(() => button.classList.remove("lit"), speed * 0.6);
}

function cosmicTrail(color) {
    const button = document.getElementById(color);
    button.classList.add("trail");
    setTimeout(() => button.classList.remove("trail"), 300);
}

function spaceTimeDistortion(on = true) {
    document.body.classList.toggle("distort", on);
    distortionActive = on;
    if (on) {
        setTimeout(() => spaceTimeDistortion(false), 800);
    }
}

function updateScore() {
    levelText.textContent = level;
    scoreText.textContent = `Score: ${level}`;
    if (level > highScore) {
        highScore = level;
        highScoreText.textContent = `High Score: ${highScore}`;
        localStorage.setItem("quantumDriftHighScore", highScore);
    }
}

function getRandomColor() {
    return colors[Math.floor(Math.random() * colors.length)];
}

function increasePatternComplexity() {
    const extra = level >= 10 ? 2 : 1;
    for (let i = 0; i < extra; i++) {
        sequence.push(getRandomColor());
    }
}

function timeWarp() {
    if (level > 5 && Math.random() < 0.3) {
        speed = Math.random() < 0.5 ? 500 : 900;
    } else {
        speed = Math.max(maxSpeed, 800 - level * 20);
    }
}

function reverseMemoryChance() {
    reverseRound = level >= 5 && level % 5 === 0;
}

function playSequence() {
    acceptingInput = false;
    reverseMemoryChance();
    timeWarp();
    spaceTimeDistortion(Math.random() < 0.2);

    const index = sequence.length - 1;
    const color = reverseRound ? sequence[0] : sequence[index];

    setTimeout(() => {
        lightUp(color);
        cosmicTrail(color);
        acceptingInput = true;
        playerSequence = [];
    }, 600);
}


function nextLevel() {
    level++;
    updateScore();
    increasePatternComplexity();
    setTimeout(playSequence, 1000);
}

function resetGame() {
    sequence = [];
    level = 0;
    glitchUsed = false;
    speed = 800;
    reverseRound = false;
    timeFreezeAvailable = true;
    quantumEchoAvailable = true;
    document.getElementById("hintBtn").disabled = false;
    updateScore();
    statusText.textContent = "Watch the pattern!";
    nextLevel();
    const energyFill = document.getElementById("energyFill");
if (energyFill) energyFill.style.width = "100%";

timeFreezeAvailable = true;
document.getElementById("freezeBtn").disabled = false;

}

function gravityShift(clickSpeed) {
    speed = Math.max(400, speed - clickSpeed * 10);
}

function timeFreeze() {
     if (isClassicMode || !timeFreezeAvailable) return;
    if (!timeFreezeAvailable) return;

    sounds.freeze.play();
    acceptingInput = false;
    statusText.textContent = "⏳ Time Freeze Activated!";
    timeFreezeAvailable = false;

    const energyFill = document.getElementById("energyFill");
    if (energyFill) energyFill.style.width = "0%";

    document.getElementById("freezeBtn").disabled = true;

    setTimeout(() => {
        statusText.textContent = "Resume!";
        acceptingInput = true;
        rechargeFreezeEnergy();  // Start refill
    }, 2000);
}

function rechargeFreezeEnergy() {
    const energyFill = document.getElementById("energyFill");
    let width = 0;

    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            timeFreezeAvailable = true;
            document.getElementById("freezeBtn").disabled = false;
        } else {
            width += 0.5; // 
            energyFill.style.width = width + "%";
        }
    }, 100);
}




function quantumEcho() {
    if (isClassicMode) return;
    if (!quantumEchoAvailable || !acceptingInput || playerSequence.length >= sequence.length) {
        statusText.textContent = "❌ Can't use Quantum Echo now!";
        return;
    }

    const index = reverseRound
        ? sequence.length - 1 - playerSequence.length
        : playerSequence.length;

    const color = sequence[index];

    if (!color) {
        statusText.textContent = "❓ Nothing to echo!";
        return;
    }

    quantumEchoAvailable = false;
    document.getElementById("hintBtn").disabled = true;
    statusText.textContent = "🔁 Echoing the next step...";
    acceptingInput = false;

    setTimeout(() => {
        lightUp(color);
        cosmicTrail(color);
        statusText.textContent = "Your Turn!";
        acceptingInput = true;
    }, 600);
}



function handlePlayerInput(color) {
    if (!acceptingInput) return;

    cosmicTrail(color);
    playSound(color);
    playerSequence.push(color);

    gravityShift(playerSequence.length);

    const expected = reverseRound
        ? sequence[sequence.length - playerSequence.length]
        : sequence[playerSequence.length - 1];

    if (color !== expected) {
        if (!glitchUsed) {
            glitchUsed = true;
            statusText.textContent = "⚠️ Glitch Margin Used!";
            return;
        } else {
            sounds.error.play();
            statusText.textContent = "❌ Game Over! Press any key to restart.";
            acceptingInput = false;
            document.addEventListener("keydown", handleFirstKey, { once: true });
            return;
        }
    }

    if (playerSequence.length === sequence.length) {
        acceptingInput = false;
        setTimeout(nextLevel, 800);
    }
}

// Key to Start Game
function handleFirstKey() {
    if (startHint) startHint.classList.add("hidden");
    if (statusText) {
        statusText.classList.remove("hidden");
        statusText.textContent = "Watch the pattern!";
    }
    resetGame();
    document.removeEventListener("keydown", handleFirstKey);
}

// Attach key listener to start game initially
document.addEventListener("keydown", handleFirstKey, { once: true });

// Button click listeners
button.forEach((btn) => {
    btn.addEventListener("click", () => handlePlayerInput(btn.id));
});

// Bonus powers
document.getElementById("freezeBtn")?.addEventListener("click", timeFreeze);
document.getElementById("hintBtn")?.addEventListener("click", quantumEcho);

// Load high score on load
window.addEventListener("load", () => {
    highScore = parseInt(localStorage.getItem("quantumDriftHighScore")) || 0;
    highScoreText.textContent = `High Score: ${highScore}`;
});

// Modal logic
document.addEventListener("DOMContentLoaded", () => {
    const howToPlayBtn = document.getElementById("howToPlayBtn");
    const howToPlayModal = document.getElementById("howToPlayModal");
    const closeModalBtn = document.getElementById("closeModal");
    document.getElementById("toggleModeBtn")?.addEventListener("click", () => {
    isClassicMode = !isClassicMode;
    const toggleBtn = document.getElementById("toggleModeBtn");
    toggleBtn.textContent = isClassicMode ? "🔮 Switch to Quantum Mode" : "🔄 Switch to Classic Mode";

    // Update UI and logic
    if (isClassicMode) {
        document.getElementById("freezeBtn").style.display = "none";
        document.getElementById("hintBtn").style.display = "none";
        document.querySelector(".energy-bar-container").style.display = "none";
        statusText.textContent = "Classic Mode Activated! Press any key to start.";
    } else {
        document.getElementById("freezeBtn").style.display = "inline-block";
        document.getElementById("hintBtn").style.display = "inline-block";
        document.querySelector(".energy-bar-container").style.display = "block";
        statusText.textContent = "Quantum Drift Mode Activated!";
    }

    // Reset game if switching modes
    document.addEventListener("keydown", handleFirstKey, { once: true });
});



    if (howToPlayBtn && howToPlayModal && closeModalBtn) {
        howToPlayBtn.addEventListener("click", () => {
            howToPlayModal.style.display = "flex";
        });

        closeModalBtn.addEventListener("click", () => {
            howToPlayModal.style.display = "none";
        });

        window.addEventListener("click", (event) => {
            if (event.target === howToPlayModal) {
                howToPlayModal.style.display = "none";
            }
        });
    }
});





// Cosmic Canvas Animation
const canvas = document.getElementById("cosmicCanvas");
const ctx = canvas.getContext("2d");

let stars = [];

function initStars(count = 100) {
    stars = [];
    for (let i = 0; i < count; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2,
            speed: Math.random() * 0.5 + 0.2,
            opacity: Math.random()
        });
    }
}

function animateStars() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";

    for (let star of stars) {
        ctx.globalAlpha = star.opacity;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Move stars
        star.y += star.speed;
        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
    }

    requestAnimationFrame(animateStars);
}

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
});

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
initStars(150);
animateStars();




function reverseMemoryChance() {
    reverseRound = !isClassicMode && level >= 5 && level % 5 === 0;
}

function timeWarp() {
    if (isClassicMode) {
        speed = 800;
    } else {
        if (level > 5 && Math.random() < 0.3) {
            speed = Math.random() < 0.5 ? 500 : 900;
        } else {
            speed = Math.max(maxSpeed, 800 - level * 20);
        }
    }
}


function spaceTimeDistortion(on = true) {
    if (isClassicMode) return;
    document.body.classList.toggle("distort", on);
    distortionActive = on;
    if (on) {
        setTimeout(() => spaceTimeDistortion(false), 800);
    }
}



