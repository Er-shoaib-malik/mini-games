let userscore = 0 ;
let compscore = 0 ;

const choices = document.querySelectorAll(".choice") ;
const msg  = document.querySelector(".msg") ;
const reset = document.querySelector(".reset") ;



const gencompchoice = () =>{
    const options = ["rock" ,"paper" ,"scissors"] ;
    const randidx = Math.floor(Math.random() *3) ;
    return options[randidx] ;
}

const playgame = (userchoice)=>{
    console.log("userchoice is ",userchoice) ;
    const compchoice = gencompchoice() ;
    console.log("compchoice is ",compchoice) ;

    if (userchoice === compchoice) {
        //draw
        msg.innerText = "IT'S A DRAW 🐻" ;
        msg.style.backgroundColor = "white" ;
        msg.style.color = "black" ;
    }
    else if( (userchoice === "paper" && compchoice === "rock") ||
             (userchoice === "rock" && compchoice === "scissors") ||
             (userchoice === "scissors" && compchoice === "paper")
    ){
        //user wins
        userscore++ ;
        document.getElementById("user-score").innerText = userscore ;
        msg.innerText = "YOU WIN 😊" ;
        msg.style.backgroundColor = "green" ;
        msg.style.color = "white" ;
    }
    else{
        //comp wins
        compscore++ ;
        document.getElementById("comp-score").innerText = compscore ;
        msg.innerText = "COMPUTER WINS 😒" ;
        msg.style.backgroundColor = "red" ;
        msg.style.color = "white" ;
    }
}


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id") ;
        playgame(userchoice) ;
    })
}
) ;


reset.addEventListener("click", () => {
    userscore = 0 ;
    compscore = 0 ;
    document.getElementById("user-score").innerText = userscore ;
    document.getElementById("comp-score").innerText = compscore ;
    msg.innerText ="PLAY YOUR MOVE" ;
    msg.style.color = "black" ;
    msg.style.backgroundColor = "lightpink" ;
})