let userScore=0;
let compScore=0;

const choices= document.querySelectorAll(".choice");
const msg= document.querySelector("#msg");
const userScorePara= document.querySelector("#user-score");
const compScorePara= document.querySelector("#comp-score");


const drawGame= ()=>{
    console.log("game was draw.");
    msg.innerText=`Game was Draw`;
    msg.style.backgroundColor="#081b31";
};


const genCompChoices=() =>{
    const options=["rock", "paper", "scissors"];
    const compIdx=Math.floor(Math.random()*3);
    return options[compIdx];
};

const showWinner=(userWin, userChoice, compChoice)=>{
    if (userWin){
        userScore++;
        userScorePara.innerText= userScore;
        console.log("You Won");
        msg.innerText=  `You Win!.Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="Green";
    } else{
        compScore++;
        compScorePara.innerText=compScore;
        console.log("You Lose");
        msg.innerText= `You lose. ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
};

const playGame=(userChoice)=>{
    console.log("user choice= ", userChoice);
    //Generate a computer choice
    const compChoice= genCompChoices();
    console.log("computer choice= ", compChoice);

    if(userChoice===compChoice){
        drawGame();
    } else {
        let userWin=true;
            if(userChoice==="rock"){
            //comp choice "paper" or "scissors"
                userWin=compChoice==="paper" ? false:true;
             } else if(userChoice==="paper"){
            //comp choices will be "rock" or "scissors"
                userWin=compChoice==="rock" ? true:false;
             } else {
                if(userChoice==="scissors"){
            
                 userWin=compChoice==="rock" ? false:true;
            }
        }
        showWinner(userWin, userChoice, compChoice);
    }

};

choices.forEach((choice) => {
    choice.addEventListener("click", ()=>{
        const userChoice= choice.getAttribute("id");
        playGame(userChoice);
    });
});