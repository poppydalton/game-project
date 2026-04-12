
function saveHighScore(leaderboard) {
  localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
}
function getHighScores() {
  const storedLeaderboard = localStorage.getItem('leaderboard');
  return storedLeaderboard ? JSON.parse(storedLeaderboard) : [];
}

let score = 0;
let timerInterval;
let timer = 0;
let gameStarted = false;
let gameEnd = false;
let currentCardCount = 0;
let easterEggTriggered = false;
const maxCards = 10;

const suits = [
  { symbol: "♥", color: "red" },
  { symbol: "♦", color: "red" },
  { symbol: "♠", color: "black" },
  { symbol: "♣", color: "black" }
];

function startGame() {
  score = 0;
  easterEggTriggered = false;
  gameStarted = true;
  gameEnd = false;
  currentCardCount = 0;
  updateScore();
 
  timer = 0;
  document.getElementById("timer").textContent = "Time: 00:00";
  startTimer();
  showCard();

  document.getElementById("startGameBtn").disabled = true;
  document.getElementById("resetBtn").disabled = false;
  document.getElementById("stopBtn").disabled = false;
}
function startTimer() {
  timerInterval = setInterval(() => {
    timer++;
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    document.getElementById("timer").textContent = `Time: ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, 200);
}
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
function checkAnswer(selectedColor, cardColor) {
  if (selectedColor === cardColor) {
    score++;
  } else {
    score--;
  }
  updateScore();
  checkForEasterEgg(); 
  document.getElementById("card").classList.add("d-none");
  setTimeout(() => {
    if (gameStarted && !gameEnd && currentCardCount < maxCards) {
      showCard();
    } else if (currentCardCount >= maxCards) {
      endGame();
    }
  }, 500);
}
function checkForEasterEgg() {
  if (score >= 5 && !easterEggTriggered) {
    alert("Easter Egg unlocked! You're on a roll!");
    easterEggTriggered = true;
  }
}
function updateScore() {
  document.getElementById("score").textContent = "Score: " + score;
}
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
  checkForEasterEgg(); 
}
function stopGame() {
  if (!gameStarted || gameEnd) return;
  clearInterval(timerInterval);
  gameStarted = false;
  gameEnd = true;
  document.getElementById("card").classList.add("d-none");
  document.getElementById("stopBtn").disabled = true;
  document.getElementById("startGameBtn").disabled = false;
  alert("Game stopped.");
}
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

document.getElementById("resetLeaderboardBtn").addEventListener("click", () => {
  localStorage.removeItem("leaderboard");
  document.getElementById("leaderboardList").innerHTML = "Leaderboard reset!";
  alert("Leaderboard has been reset!");
});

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

document.getElementById("resetBtn").addEventListener("click", () => {
  clearInterval(timerInterval);
  startGame();
});
document.getElementById("stopBtn").addEventListener("click", stopGame);

document.getElementById("howToPlayBtn").addEventListener("click", () => {
  alert("Click Red for hearts and diamonds, and Black for clubs and spades. If you guess wrong, one point is taken off. Click the reset button to play again.");
});
