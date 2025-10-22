// The Rock, Paper, Scissors Game (20 points)


// Prompt player for pick
let playerChoice = prompt("Enter rock, paper, or scissors:").toLowerCase();  
const options = ["rock", "paper", "scissors"];

// Validate player's pick
if (!options.includes(playerChoice)) {
    alert("Error! You must enter rock, paper, or scissors.");
} else {
    // computer picks
    const computerChoiceKey = Math.floor(Math.random() * 3);
    const computerChoice = options[computerChoiceKey];
    alert(`Computer picked: ${computerChoice}`);

    // who won?
    if (playerChoice === computerChoice) {
        alert("It's a tie!");
    } else if ((playerChoice === "rock" && computerChoice === "scissors") ||
               (playerChoice === "scissors" && computerChoice === "paper") ||
               (playerChoice === "paper" && computerChoice === "rock")) {
        alert("You win!");
    } else {
        alert("Computer wins!");
    }
}

