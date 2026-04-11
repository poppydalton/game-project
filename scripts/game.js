// Helper functions for saving and retrieving high scores
function saveHighScore(leaderboard) {
  localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
}

function getHighScores() {
  const storedLeaderboard = localStorage.getItem('leaderboard');
  return storedLeaderboard ? JSON.parse(storedLeaderboard) : [];
}

// Game variables
let score = 0;
let timerInterval;
let timer = 0;
let gameStarted = false;
let gameEnd = false;
let currentCardCount = 0;
let easterEggTriggered = false;
const maxCards = 10;

// Card data (red and black suits)
const suits = [
  { symbol: "♥", color: "red" },
  { symbol: "♦", color: "red" },
  { symbol: "♠", color: "black" },
  { symbol: "♣", color: "black" }
];

// Start the game
function startGame() {
  score = 0;
  easterEggTriggered = false;
  gameStarted = true;
  gameEnd = false;
  currentCardCount = 0;
  updateScore();

  // Reset timer
  timer = 0;
  document.getElementById("timer").textContent = "Time: 00:00";
  startTimer();
  showCard();

  // Disable start button, enable reset button
  document.getElementById("startBtn").disabled = true;
  document.getElementById("resetBtn").disabled = false;
  document.getElementById("stopBtn").disabled = false;
}

// Timer function
function startTimer() {
  timerInterval = setInterval(() => {
    timer++;
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    document.getElementById("timer").textContent = `Time: ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, 200);
}

// Show the next card
function showCard() {
  if (!gameStarted || gameEnd || currentCardCount >= maxCards) return;

  const randomSuit = suits[Math.floor(Math.random() * suits.length)];
  const card = document.getElementById("card");

  card.textContent = randomSuit.symbol;
  card.classList.remove("d-none");
  card.classList.remove("red", "black");
  card.classList.add(randomSuit.color);

  document.getElementById("redBtn").onclick = function () {
    checkAnswer("red", randomSuit.color);
  };

  document.getElementById("blackBtn").onclick = function () {
    checkAnswer("black", randomSuit.color);
  };

  currentCardCount++;
}

// Check if the user's answer is correct
function checkAnswer(selectedColor, cardColor) {
  if (selectedColor === cardColor) {
    score++;
  } else {
    score--;
  }

  updateScore();
  checkForEasterEgg(); // **Modified**: Check for Easter egg after each score update

  document.getElementById("card").classList.add("d-none");

  setTimeout(() => {
    if (gameStarted && !gameEnd && currentCardCount < maxCards) {
      showCard();
    } else if (currentCardCount >= maxCards) {
      endGame();
    }
  }, 500);
}

// Easter egg function for console hint
function checkForEasterEgg() {
  if (score >= 5 && !easterEggTriggered) {
    alert("Easter Egg unlocked! You're on a roll!");
    easterEggTriggered = true;
  }
}

// Update the score display
function updateScore() {
  document.getElementById("score").textContent = "Score: " + score;
}

// End the game and record the score
function endGame() {
  clearInterval(timerInterval);
  gameEnd = true;
  document.getElementById("stopBtn").disabled = true;

  const playerName = document.getElementById("playerName").value || "Anonymous";
  const leaderboard = getHighScores();
  leaderboard.push({ name: playerName, score: score, time: timer });

  leaderboard.sort((a, b) => b.score - a.score || a.time - b.time);

  saveHighScore(leaderboard);
  alert("Game over! Your score has been added to the leaderboard.");

  checkForEasterEgg(); // Also check for the Easter egg at the end of the game
}

function stopGame() {
  if (!gameStarted || gameEnd) return;

  clearInterval(timerInterval);
  gameStarted = false;
  gameEnd = true;
  document.getElementById("card").classList.add("d-none");
  document.getElementById("stopBtn").disabled = true;
  document.getElementById("startBtn").disabled = false;
  alert("Game stopped.");
}

// Show leaderboard
document.getElementById("leaderboardBtn").addEventListener("click", () => {
  const leaderboard = getHighScores();
  const leaderboardList = document.getElementById("leaderboardList");
  leaderboardList.innerHTML = "";

  leaderboard.forEach(entry => {
    const li = document.createElement("li");
    li.textContent = `${entry.name} - Score: ${entry.score} - Time: ${entry.time}s`;
    leaderboardList.appendChild(li);
  });

  new bootstrap.Modal(document.getElementById("leaderboardModal")).show();
});

// Reset leaderboard
document.getElementById("resetLeaderboardBtn").addEventListener("click", () => {
  localStorage.removeItem("leaderboard");
  document.getElementById("leaderboardList").innerHTML = "Leaderboard reset!";
  alert("Leaderboard has been reset!");
});

// Start or reset game
document.getElementById("startGameBtn").addEventListener("click", () => {
  const playerName = document.getElementById("playerName").value;
  if (playerName) {
    document.getElementById("nameSection").classList.add("d-none");
    document.getElementById("gameSection").classList.remove("d-none");
    startGame();
  } else {
    alert("Please enter a name to start the game!");
  }
});

// Reset game
document.getElementById("resetBtn").addEventListener("click", () => {
  if (gameEnd) {
    clearInterval(timerInterval);
    document.getElementById("nameSection").classList.remove("d-none");
    document.getElementById("gameSection").classList.add("d-none");
    document.getElementById("resetBtn").disabled = true;
    document.getElementById("stopBtn").disabled = true;
    document.getElementById("startBtn").disabled = false;
  }
});

document.getElementById("stopBtn").addEventListener("click", stopGame);

// Show "How to Play" Instructions
document.getElementById("howToPlayBtn").addEventListener("click", () => {
  alert("Click Red for hearts and diamonds, and Black for clubs and spades. If you guess wrong, one point is taken off.");
});