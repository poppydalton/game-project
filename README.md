# Project Name
Red or Black Card Game

April 13th, 2026

# Game Objective
This game is to test reaction time. When you start the game, you will see a card with a suit (hearts, diamonds, spades, or clubs) and a color with the card (red or black). Your task is to quickly decide if the card's color is red (hearts or diamonds) or black (spades or clubs), and click the appropriate button ("Red" or "Black") associated with that card. 
At the end of the game, after you have made 10 decisions, the game will stop the timer and record your score, based on how many correct answers given, and time. Your score will be saved to the leaderboard.

# Brief Rules
To begin, enter a name and click the "Start Game" button.

A card will be displayed with either red or black based on its suit.

Based on the card's suit and color, click the appropriate button.

If the color matches your choice, you will earn a point. If it does not, you will lose a point.

The game is time. As soon as you click "Start Game", the time will begin counting. 

You will need to react quickly to each card. After 10 rounds, the timer will stop. 

Your final score and time will be displayed in the leaderboard.

You can reset the game anytime by clicking the "Reset" button. This will clear your score and allow you to start a new game.

# Tech Used
HTML5

JAVASCRIPT

CSS

LocalStorage

Bootstrap 5

# Resource Links
[Bootstrap NavBar Link](https://getbootstrap.com/docs/5.3/components/navbar/)

[W3Schools Unicode Symbols](https://www.w3schools.com/charsets/ref_utf_symbols_intro.asp)

[W3Schools JavaScript Tutorial Link](https://www.w3schools.com/js/)

[W3Schools CSS Tutorial Link ](https://www.w3schools.com/css/) 

[Google Font](https://fonts.google.com/selection/embed)

I used ChatGpt and Co-Pilot to help identify any errors and to help complete blocks of code.

# Code Snippet
```
export function saveHighScore(score) {
    localStorage.setItem("highScore", score);
}

export function getHighScores() {
    return JSON.parse(localStorage.getItem("leaderboard")) || [];
}
```
The saveHighScore() function saves your score and time to your browser. The getHighScores() function retrieves the saved scores to display the leaderboard. This allows the game to track and show your best scores over time.

# WireFrame

<img width="522" height="694" alt="wireframe" src="https://github.com/user-attachments/assets/2317b26d-1315-455b-ae9f-38373a218846" />
