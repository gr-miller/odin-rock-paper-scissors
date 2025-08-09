let humanScore = 0;
let computerScore = 0;

const getComputerChoice = () => {
    const choices = ["rock", "paper", "scissors"];
    let index = Math.floor(Math.random() * 3);
    return choices[index];
}

const getHumanChoice = () => {
    let choices = document.querySelector("#choices");

    choices.addEventListener('click', (e) => {
        let target = e.target;

        switch(target.id){
            case 'rock':
                return (target.id);
            case 'paper':
                return (target.id)
            case 'scissor':
                return (target.id);
        }
    });
}

const playRound = (humanChoice, computerChoice) => {
    if(!humanChoice) return;
    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
    } else if (
        (humanChoice === "rock" && computerChoice === "scissor") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissor" && computerChoice === "paper")
    ) {
        humanScore++;
        console.log("You win!" + humanChoice + " beats " + computerChoice);
    } else {
        computerScore++;
        console.log("You lose! " + computerChoice + " beats " + humanChoice);
    }
}

playRound(getHumanChoice(), getComputerChoice());