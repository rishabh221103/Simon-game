let GameSeq = [];
let UserSeq = [];

let btns = ["red", "yellow", "green", "purple"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function(){
    if(started == false){
        console.log("game is started");
        started = true;

        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 250);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp(){
    UserSeq = [];
    level ++ ; /* level update hoga */
    h2.innerText=`Level ${level}`; /* update hone ke bad h2 mai nya level update hoga */

    let randIdx = Math.floor(Math.random() * 3); /* random index choose krenge */
    let randClr = btns[randIdx]; /* random num se array mai se us random number pr jo clr hoga vo choose krenge */
    let randBtn = document.querySelector(`.${randClr}`); /* clr ki help se class bnaenge class ki help se fir queryselector se btn ko hi choose kr lenge*/
    console.log(randBtn);
    GameSeq.push(randClr);
    console.log(GameSeq);
    gameFlash(randBtn); /* yhan pr btn flash hoga */
}

function checkAns(idx){
    if(UserSeq[idx]==GameSeq[idx]){
        if(UserSeq.length==GameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
      h2.innerHTML=`Game over! Your score was <b>${level}</b> <br>Press any key to restart`; 
      document.querySelector("body").style.backgroundColor = "red";
      setTimeout(function(){
        document.querySelector("body").style.backgroundColor = "white";
      },150);
      reset();  
    }
}

function pressBtn(){
    let btn = this;
    userFlash(btn);
    usercolor = btn.getAttribute("id");
    console.log(usercolor);
    UserSeq.push(usercolor);
    checkAns(UserSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn")
for(btn of allBtns){
    btn.addEventListener("click", pressBtn);
}

function reset(){
    started=false;
    GameSeq=[];
    UserSeq=[];
    level=0;
}