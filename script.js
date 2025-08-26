let gameseq=[];
let userseq=[];
let level=0;
let started=false;
let colors=["btn1","btn2","btn3","btn4"];
let h2=document.querySelector('h2');
let h3=document.querySelector('h3');
let highscore=0;

document.addEventListener('keypress',function(){
    if(started==false){
        started=true;
        levelup();
    }
});
function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function checkAns(){
    flag=true;
    for(let idx=0;idx<level;idx++){
        if (userseq[idx]!=gameseq[idx]){
            flag=false;
            h2.innerText=`Your score is ${level-1} .press any key to restart the game`;
            highscore=Math.max(highscore,level-1);
            started=false;
            level=0;
            gameseq=[];
            h3.innerText=`Highest score : ${highscore}`;
            document.querySelector('body').style.backgroundColor='red';
            setTimeout(function(){
                document.querySelector('body').style.backgroundColor='white';
            },150);
        }
    }

    if(flag==true){
    setTimeout(levelup,2000); 
    }
}
function levelup(){
    userseq=[];
    level+=1;
    h2.innerText=`Level ${level}`;
    let idx=Math.floor(Math.random()*3);
    let btnpressed=document.querySelector(`.${colors[idx]}`);
    gameflash(btnpressed);
    gameseq.push(btnpressed.getAttribute('id'));
}



for(bt of colors){
    let btnpressed=document.querySelector(`.${bt}`);
    btnpressed.addEventListener("click",function(){
        userflash(btnpressed);
        userseq.push(btnpressed.getAttribute('id'));
        if(userseq.length==gameseq.length){
            checkAns();
            userseq=[];
        }
    });
}