var screen = document.querySelector('#screen');
var btn = document.querySelectorAll('.btn');
var hover = document.querySelectorAll("button") ;
for (item of hover){
    item.style.cursor = 'pointer';
}

for (item of btn){
    item.addEventListener('click', function(e){
        btntext=e.target.innerText;

            if(btntext =='x')
            {
                btntext= '*';
            }

            if(btntext=='/')
            {
                btntext='/';
            }
            screen.value += btntext;
    });
}


function sin()
{
    screen.value=Math.sin(screen.value);
}

function cos()
{
    screen.value=Math.cos(screen.value);
}

function tan()
{
    screen.value=Math.tan(screen.value);
}

function pow()
{
    screen.value=Math.pow(screen.value,2);
}

function sqrt()
{
    screen.value=Math.sqrt(screen.value,2);
}

function log()
{
    screen.value=Math.log(screen.value);
}

function pi()
{
    screen.value += 3.14159265359;
}

function e()
{
    screen.value +=2.71828182846;
}

function fact() {
    var num = Number(screen.value);
    if (num < 0) {
        screen.value = "Error";
        return;
    }
    if (num === 0 || num === 1) {
        screen.value = 1;
        return;
    }

    var f = 1;
    for (let i = 2; i <= Math.floor(num); i++) {
        f *= i;
    }

    screen.value = f;
}

function backspc() {
    screen.value = screen.value.slice(0, -1);

}



let modebtn = document.querySelector(".mode");
let curmode = "bright";
document.querySelector(".mode").style.cursor = "pointer";

modebtn.addEventListener("click", function () {
    let p = document.querySelector(".modename");
    let body = document.querySelector("body");

    if (curmode === "bright") {
        curmode = "dark";
        body.classList.add("dark");
        p.innerHTML = "Dark Mode";
        p.style.color = "white" ;
        
        }
    
     else {
        curmode = "bright";
        body.classList.remove("dark");
        p.innerHTML = "Bright Mode";
        p.style.color = "black" ;
}}
);