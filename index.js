const choises = ['rock', 'paper', 'scissors'];

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");

let playerScore = 0;
let computerScore = 0;

function playGame(playerChoise) {

    const computerChoise = choises[Math.floor(Math.random() * 3)];
    let result = "";

    if (playerChoise === computerChoise) {
        result = "IT'S A TIE!🤔";
    }
    else {

        switch (playerChoise) {
            case "rock":
                result = (computerChoise === "scissors") ? "YOU WIN..🤩" : "YOU LOST..😒"
                break;

            case "paper":
                result = (computerChoise === "rock") ? "YOU WIN..🤩" : "YOU LOST..😒"
                break;

            case "scissors":
                result = (computerChoise === "paper") ? "YOU WIN..🤩" : "YOU LOST..😒"
                break;
        }
    }

    playerDisplay.textContent = `PLAYER: ${playerChoise}`;
    computerDisplay.textContent = `COMPUTER: ${computerChoise}`;
    resultDisplay.textContent = result;

    resultDisplay.classList.remove("greenText", "redText");

    switch (result) {
        case "YOU WIN..🤩":
            resultDisplay.classList.add("greenText")
            playerScore++;
            playerScoreDisplay.textContent = playerScore;
            break;
        case "YOU LOST..😒":
            resultDisplay.classList.add("redText")
            computerScore++;
            computerScoreDisplay.textContent = computerScore;
            break;
    }

}