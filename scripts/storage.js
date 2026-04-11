export function saveHighScore(score) {
    localStorage.setItem("highScore", score);
}

export function getHighScores() {
    return JSON.parse(localStorage.getItem("leaderboard")) || [];
}