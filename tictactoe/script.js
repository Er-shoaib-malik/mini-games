let boxes = document.querySelectorAll(".box") ;
let resetbtn = document.querySelector("#reset-btn") ;
let newbtn = document.querySelector(".new-game") ;
let msg = document.querySelector(".msg") ;
let msgcont = document.querySelector(".winner") ;


//winning patterns 
let winpat = [[0,1,2],
[0,3,6],
[0,4,8],
[1,4,7],
[2,5,8],
[2,4,6],
[3,4,5],
[6,7,8]
] ;


//flag
let turnO = true ;


//extracting each box to play game

boxes.forEach((box) => {
    box.addEventListener("click" ,()=> {
        console.log("box was clicked")
        if(turnO){
            box.innerHTML = "O" ;
            turnO = false ;
            
        }
        else{
            box.innerHTML = "X" ;
            turnO = true ;
        }
        box.disabled = true ;
        checkwinner() ;
    })
    

    }
)


//functions to enable os disable boxees
let disableboxes = () =>{
    boxes.forEach((box) => {
        box.disabled = true ;
    })
}
let enableboxes = ()=> {
    boxes.forEach((box) => {
        box.disabled = false ;
    })
    msgcont.classList.add("hide") ;
}


//function to show winner
function showwinner(winner){
    msg.innerHTML = `${winner} wins` ;
    msgcont.classList.remove("hide") ;
    disableboxes() ;
} ;


//function to check winner
function checkwinner(){
    for(let pat of winpat){
        let pos1val = boxes[pat[0]].innerText ;
        let pos2val = boxes[pat[1]].innerText ;
        let pos3val = boxes[pat[2]].innerText ;

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                console.log(`${pos1val} winner`)
                showwinner(pos1val) ;
                
                
            }
        }
    }
} ;


//button handler
let btn = ()=>{
        boxes.forEach((box) => {
            box.innerHTML = "" ;
            box.disabled = false ;
        })
        turnO = true ;
        enableboxes() ; 
}

resetbtn.addEventListener("click",btn) ;

newbtn.addEventListener("click" ,btn);
