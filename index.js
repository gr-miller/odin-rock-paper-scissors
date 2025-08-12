let humanScore = 0;
let computerScore = 0;

const message = document.getElementById('message');
const humanScoreDisplay = document.getElementById('human');
const computerScoreDisplay = document.getElementById('computer');

const getComputerChoice = () => {
    const choices = ["rock", "paper", "scissor"];
    let index = Math.floor(Math.random() * 3);
    return choices[index];
}

const getHumanChoice = () => {
    return new Promise((resolve) => {
        let choices = document.querySelector("#choices");

        const handleClick = (e) => {
            let target = e.target;

            if (["rock", "paper", "scissor"].includes(target.id)) {
                resolve(target.id);
            }
        };

        choices.addEventListener('click', handleClick);
    });
};

const playRound = (humanChoice, computerChoice) => {
    if (!humanChoice) return;
    if (humanChoice === computerChoice) {
        message.innerText = "It is a tie";
    } else if (
        (humanChoice === "rock" && computerChoice === "scissor") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissor" && computerChoice === "paper")
    ) {
        humanScore++;
        // console.log("You win!" + humanChoice + " beats " + computerChoice);
        humanScoreDisplay.innerText = humanScore;
        message.innerText = `You win!" ${humanChoice} beats ${computerChoice}`
    } else {
        computerScore++;
        // console.log("You lose! " + computerChoice + " beats " + humanChoice);
        computerScoreDisplay.innerText = computerScore;
        message.innerText = `You lose!" ${computerChoice} beats ${humanChoice}`;

    }
}

const game = async () => {
    for (let round = 1; round <= 3; round++) {

        const humanChoice = await getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }
    if (humanScore === computerScore){
        message.innerText = "Its a tie";
    } else if (humanScore > computerScore){
        message.innerText = "You win";
    } else {
        message.innerText = "You lose";
        
    }

}
game();