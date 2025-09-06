let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#Computer-score");

const genCompChoice = () => {
  const option = ["rock", "paper", "scissor"];
  const randIdx = Math.floor(Math.random() * 3);
  return option[randIdx];
};

const showWinner = (userWin, userChoice, CompChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    console.log("You Win!");
    msg.innerText = "You Win! " + "Your " + userChoice + " beats " + CompChoice;
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    console.log("You Lose");
    msg.innerText = "You lose. " + CompChoice + " beats your " + userChoice;
    msg.style.backgroundColor = "red";
  }
};
const drawGame = () => {
  console.log("Game was Draw.");
};

const playGame = (userChoice) => {
  console.log("user choice = ", userChoice);
  const CompChoice = genCompChoice();
  console.log("computer choice = ", CompChoice);

  if (userChoice === CompChoice) {
    drawGame();
    msg.innerText = "Game was Draw";
    msg.style.backgroundColor = "grey";
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = CompChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = CompChoice === "scissor" ? false : true;
    } else {
      userWin = CompChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, CompChoice);
  }
};
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});

// Reset button functionality
const resetBtn = document.getElementById("reset-btn");
resetBtn.addEventListener("click", () => {
  userScore = 0;
  compScore = 0;
  userScorePara.innerText = userScore;
  compScorePara.innerText = compScore;
  msg.innerText = "Play your move";
  msg.style.backgroundColor = "";
});
