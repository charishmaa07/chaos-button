/* =========================================================
   CHAOS BUTTON - SCRIPT.JS
========================================================= */

// Elements
const chaosButton = document.getElementById("chaosButton");
const counter = document.getElementById("counter");
const achievement = document.getElementById("achievement");
const achievementPopup =
document.getElementById("achievementPopup");

const achievementText =
document.getElementById("achievementText");
const scoreText=document.getElementById("score");

const levelText=document.getElementById("level");

const mysteryText=document.getElementById("mystery");

const resetButton=document.getElementById("resetGame");

let score=Number(localStorage.getItem("score"))||0;

let level=Number(localStorage.getItem("level"))||1;

scoreText.innerHTML=score;

levelText.innerHTML=level;

// Load saved clicks
let clicks = 0;
counter.innerHTML = `Clicks : ${clicks}`;

// -------------------------
// ACHIEVEMENTS
// -------------------------

function showAchievement(name){

achievement.innerHTML="🏆 "+name;

achievementText.innerHTML=name;

achievementPopup.classList.add("show");

setTimeout(()=>{

achievementPopup.classList.remove("show");

},3000);

}

function updateAchievement(){

if(clicks==1)

showAchievement("First Click");

if(clicks==10)

showAchievement("Chaos Beginner");

if(clicks==25)

showAchievement("Chaos Lover");

if(clicks==50)

showAchievement("Button Addict");

if(clicks==100)

showAchievement("CHAOS MASTER");

}

updateAchievement();

// -------------------------
// CLICK EVENT
// -------------------------

chaosButton.addEventListener("click", () => {

    // Increase click count
    clicks++;
    score+=10;

scoreText.innerHTML=score;

localStorage.setItem("score",score);

if(score>=level*100){

level++;

levelText.innerHTML=level;

localStorage.setItem("level",level);

confettiBlast();

speak();

}
    increaseChaos();

    // Save

    // Update UI
    counter.innerHTML = `Clicks : ${clicks}`;

    updateAchievement();

    // --------------------
// INSANE MODE
// --------------------

if(Math.random()<0.05){

for(let i=0;i<5;i++){

setTimeout(()=>{

const random=

chaosEffects[Math.floor(Math.random()*chaosEffects.length)];

random();

},i*200);

}

return;

}

    // Pick a random effect
    const randomEffect = chaosEffects[
        Math.floor(Math.random() * chaosEffects.length)
    ];

    randomEffect();

});

// -------------------------
// SECRET DOUBLE CLICK MODE
// -------------------------

chaosButton.addEventListener("dblclick", () => {

    fireworks();

    confettiBlast();

    speak();

});

// -------------------------
// KEYBOARD SHORTCUTS
// -------------------------

document.addEventListener("keydown", (e) => {

    if (e.key === " ") {

        e.preventDefault();

        chaosButton.click();

    }

    if (e.key.toLowerCase() === "c") {

        chaosMode();

    }

});

// -------------------------
// RANDOM AUTO CHAOS
// -------------------------

setInterval(() => {

    if (Math.random() < 0.08) {

        const randomEffect = chaosEffects[
            Math.floor(Math.random() * chaosEffects.length)
        ];

        randomEffect();

    }

}, 10000);

// -------------------------
// WELCOME MESSAGE
// -------------------------

setTimeout(() => {

    speak();

}, 1000);

console.log("☢ CHAOS BUTTON LOADED SUCCESSFULLY!");
/* =====================================
CHAOS LEVEL
===================================== */

let chaosLevel=1;

function increaseChaos(){

if(clicks%20===0){

chaosLevel++;

console.log("Chaos Level :",chaosLevel);

}

}

setInterval(()=>{

if(Math.random()<0.02*chaosLevel){

const random=

chaosEffects[Math.floor(Math.random()*chaosEffects.length)];

random();

}

},8000);
/* =======================
RESET
======================= */

resetButton.onclick=()=>{

if(confirm("Reset everything?")){

localStorage.clear();

location.reload();

}

};

/* =======================
MYSTERY BOX
======================= */

setInterval(()=>{

if(clicks>0 && clicks%25===0){

mysteryText.innerHTML="OPENED 🎉";

confettiBlast();

popupChaos();

}

},1000);

/* =======================
FINAL BOSS
======================= */

function bossMode(){

hackerMode();

setTimeout(()=>{

emojiRain();

},500);

setTimeout(()=>{

fireworks();

},1000);

setTimeout(()=>{

chaosMode();

},1500);

}

if(clicks===100){

bossMode();

}
/* ===========================
LOADING SCREEN
=========================== */

window.addEventListener("load",()=>{

const loader=document.getElementById("loadingScreen");

const container=document.getElementById("container");

container.style.opacity="0";

setTimeout(()=>{

loader.classList.add("hiddenLoader");

container.classList.add("fadeIn");

container.style.opacity="1";

speechSynthesis.cancel();

const msg=new SpeechSynthesisUtterance(

"Welcome to Chaos Button. Good luck surviving the chaos."

);

msg.rate=1;

speechSynthesis.speak(msg);

},2500);

});