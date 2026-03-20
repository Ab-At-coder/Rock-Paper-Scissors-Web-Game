// Storing Initial Score numbers
let userScore = 0;
let compScore = 0;

// Adding choices display
let userChoiceDisp = document.querySelector("#user-choice");
let compChoiceDisp = document.querySelector("#comp-choice");


// Accesing score numbers
let userScrnDisplay = document.querySelector("#user-score");
let compScrnDisplay = document.querySelector("#comp-score");


// Accessing buttons (choices)
const choices = document.querySelectorAll(".choice");


// Accessing game winner result text
const winnerMsg = document.querySelector("#result-msg");

// Draw game function
const drawGame = () => {
    console.log("DRAW!");
    winnerMsg.innerText = "Game DRAW!";
};

// Display of winner
const showWinner = (userWin) => {
    if(userWin){
        console.log("User wins!")
        winnerMsg.innerText = "Congrats! You Win!";
        userScore += 1;
        userScrnDisplay.innerText = userScore;
    }
    else{
        console.log("Computer Wins! Try Again!");
        winnerMsg.innerText = "Oops! Computer Wins. Try Again!";
        compScore += 1;
        compScrnDisplay.innerText = compScore;
    }
}

// Creating computer choice and winning logic
const genCompChoice = () => {
    const compOptions = ["rock", "paper", "scissor"];
    const randomIndx = Math.floor(Math.random() * 3);
    return compOptions[randomIndx];
};

const playGame = (userChoice) => {
    console.log("user choice is ", userChoice);
    userChoiceDisp.innerText = `User choice : ${userChoice}`;
    // Generating computer choice
    const compChoice = genCompChoice();
    console.log("computer choice is ", compChoice);
    compChoiceDisp.innerText = `Comp choice : ${compChoice}`;

    // game logic
    if(userChoice === compChoice){
        drawGame();
    }

    else{
        let userWin = true;
        if(userChoice === "rock"){
            // computer choice is paper or scissor
            userWin = (compChoice === "paper") ? false : true;
        }
        else if(userChoice === "paper"){
            // computer choice is rock or scissor
            userWin = (compChoice === "scissor") ? false : true;
        }
        else{
            // computer choice is rock or paper
            userWin = (compChoice === "rock") ? false : true;
        }
        showWinner(userWin);
    }
};


// Adding event listener to buttons
choices.forEach(choice => {
    console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});


// Adding refresh-page button
let refreshPage = document.querySelector("#refresh");
refreshPage.addEventListener("click", () => {
    location.reload();
});