const prompt = require("prompt-sync")();

const choice = ["Rock", "Scissors", "Paper"];
let humanScore = 0;
let computerScore = 0;
let maxRound = 3;
let round = 0;

function getComputerChoice() {
  let choiceCom = Math.floor(Math.random() * choice.length);
  return choice[choiceCom];
}

function playRound(human) {
  let computerChoice = getComputerChoice();

  if (human === computerChoice) {
    console.log("It's a tie!");
  } else if (
    (human === "Rock" && computerChoice === "Scissors") ||
    (human === "Scissors" && computerChoice === "Paper") ||
    (human === "Paper" && computerChoice === "Rock")
  ) {
    humanScore++;
    console.log(`You Win! ${human} beats ${computerChoice}`);
  } else {
    computerScore++;
    console.log(`You Lose! ${computerChoice} beats ${human}`);
  }
}

function playGame() {
  while (round < maxRound) {
    let human = prompt("Enter your choice (Rock, Paper, Scissors): ");
    human = human.charAt(0).toUpperCase() + human.slice(1).toLowerCase();

    playRound(human);
    console.log(`Score: You ${humanScore} - Computer ${computerScore}`);
    round++;
  }

  console.log("Game Over!");
  if (humanScore > computerScore) {
    console.log("You win the game!");
  } else if (humanScore < computerScore) {
    console.log("You lose the game!");
  } else {
    console.log("It's a tie!");
  }
}

playGame();