/* =========================================================
   CHAOS BUTTON - EFFECTS.JS (PART 1)
========================================================= */

const funnyLines = [
    "I told you not to press it!",
    "Seriously?",
    "You never listen.",
    "Stop clicking!",
    "You are officially addicted.",
    "Chaos level increasing.",
    "Are you trying to break me?",
    "I dare you to stop.",
    "You clicked again 😂",
    "More chaos incoming!"
];

const popupMessages = [
    "🚨 Virus Detected!",
    "👀 FBI is Watching",
    "😂 Nice Try!",
    "💀 System Failure",
    "🔥 Maximum Chaos",
    "🎉 Congratulations!",
    "🤯 Reality Glitched",
    "⚠ Error 404 Brain Not Found"
];

let buttonScale = 1;

/* ----------------------------- */

function confettiBlast(){

    confetti({
        particleCount:500,
        spread:360,
        startVelocity:70,
        gravity:0.8,
        ticks:350,
        origin:{
            x:Math.random(),
            y:Math.random()
        }
    });

}

/* ----------------------------- */

function screenShake(){

    document.body.classList.add("shake");

    setTimeout(()=>{
        document.body.classList.remove("shake");
    },500);

}

/* ----------------------------- */

function rotatePage(){

    document.body.classList.add("rotate");

    setTimeout(()=>{
        document.body.classList.remove("rotate");
    },800);

}

/* ----------------------------- */

function rainbow(){

    let interval = setInterval(()=>{

        document.body.style.background =
        `hsl(${Math.random()*360},100%,50%)`;

    },80);

    setTimeout(()=>{

        clearInterval(interval);

        document.body.style.background =
        "radial-gradient(circle at top,#3b0a45,#120016,#050505)";

    },2000);

}

/* ----------------------------- */

function growButton(){

    buttonScale += 0.18;

    const angle = Math.random()*30-15;

    chaosButton.style.transform =
    `scale(${buttonScale}) rotate(${angle}deg)`;

}

/* ----------------------------- */

function speak(){

    speechSynthesis.cancel();

    const msg = new SpeechSynthesisUtterance(

        funnyLines[
            Math.floor(Math.random()*funnyLines.length)
        ]

    );

    msg.rate = 1.1;
    msg.pitch = 1.2;
    msg.volume = 1;

    speechSynthesis.speak(msg);

}

/* ----------------------------- */

function lightning(){

    document.body.classList.add("flash");

    setTimeout(()=>{

        document.body.classList.remove("flash");

    },250);

}

/* ----------------------------- */

function discoMode(){

    document.body.classList.add("disco");

    setTimeout(()=>{

        document.body.classList.remove("disco");

    },3000);

}

/* ----------------------------- */

function fakeVirus(){

    let popup = document.createElement("div");

    popup.className="popup";

    popup.innerHTML=`

    <h2>⚠ Installing Virus...</h2>

    <br>

    ███████████ 99%

    <br><br>

    Just Kidding 😂

    `;

    popup.style.left="50%";
    popup.style.top="50%";

    popup.style.transform="translate(-50%,-50%)";

    document.body.appendChild(popup);

    setTimeout(()=>{

        popup.remove();

    },2200);

}

/* ----------------------------- */

function popupChaos(){

    let box=document.createElement("div");

    box.className="popup";

    box.innerHTML=
    popupMessages[
        Math.floor(Math.random()*popupMessages.length)
    ];

    box.style.left=
    Math.random()*80+"%";

    box.style.top=
    Math.random()*80+"%";

    document.body.appendChild(box);

    setTimeout(()=>{

        box.remove();

    },1500);

}

/* ----------------------------- */

function emojiRain(){

const emojis=[
"😂","🔥","💀","👀","🎉","🍌",
"🐸","🚀","🤯","✨","💥","👻"
];

for(let i=0;i<90;i++){

let emoji=document.createElement("div");

emoji.className="fallingEmoji";

emoji.innerHTML=
emojis[Math.floor(Math.random()*emojis.length)];

emoji.style.left=Math.random()*window.innerWidth+"px";

emoji.style.top=(-Math.random()*600)+"px";

emoji.style.fontSize=
(20+Math.random()*70)+"px";

document.body.appendChild(emoji);

let x=(Math.random()-0.5)*800;

let rotate=Math.random()*1440;

emoji.animate([

{
transform:"translate(0,0) rotate(0deg)"
},

{
transform:`translate(${x}px,
${window.innerHeight+700}px)
rotate(${rotate}deg)`
}

],{

duration:2000+Math.random()*3000,

easing:"ease-in",

fill:"forwards"

});

setTimeout(()=>{

emoji.remove();

},5000);

}

}

/* ----------------------------- */

function fireworks(){

for(let i=0;i<6;i++){

setTimeout(()=>{

confetti({

particleCount:120,

spread:120,

origin:{

x:Math.random(),

y:Math.random()*0.7

}

});

},i*300);

}

}
/* =========================================================
   CHAOS BUTTON - EFFECTS.JS (PART 2)
========================================================= */

/* ----------------------------- */
/* MATRIX MODE */

function matrixMode(){

    const oldBg = document.body.style.background;
    const oldColor = document.body.style.color;

    document.body.style.background = "black";
    document.body.style.color = "#00ff00";

    let rain = document.createElement("div");

    rain.style.position = "fixed";
    rain.style.left = "0";
    rain.style.top = "0";
    rain.style.width = "100%";
    rain.style.height = "100%";
    rain.style.pointerEvents = "none";
    rain.style.fontFamily = "monospace";
    rain.style.fontSize = "20px";
    rain.style.color = "#00ff00";
    rain.style.opacity = "0.35";
    rain.style.whiteSpace = "pre-wrap";
    rain.style.zIndex = "999";

    let chars = "";

    for(let i=0;i<1800;i++){

        chars += Math.random()>0.5 ? "1" : "0";

        if(i%60===0)
            chars+="\n";

    }

    rain.innerText = chars;

    document.body.appendChild(rain);

    setTimeout(()=>{

        rain.remove();

        document.body.style.background = oldBg;
        document.body.style.color = oldColor;

    },3000);

}

/* ----------------------------- */
/* BUTTON ESCAPE */

function escapeButton(){

    const btn = document.getElementById("chaosButton");

    btn.style.position="absolute";

    btn.style.left =
    Math.random()*(window.innerWidth-250)+"px";

    btn.style.top =
    Math.random()*(window.innerHeight-120)+"px";

}

/* ----------------------------- */
/* EARTHQUAKE */

function earthquake(){

    let count=0;

    const interval = setInterval(()=>{

        document.body.style.transform=
        `translate(
        ${(Math.random()-0.5)*30}px,
        ${(Math.random()-0.5)*30}px
        )`;

        count++;

        if(count>20){

            clearInterval(interval);

            document.body.style.transform="";

        }

    },40);

}

/* ----------------------------- */
/* BUTTON SPIN */

function spinButton(){

    const btn=document.getElementById("chaosButton");

    btn.animate([

        {transform:"rotate(0deg)"},

        {transform:"rotate(360deg)"},

        {transform:"rotate(720deg)"}

    ],{

        duration:1000

    });

}

/* ----------------------------- */
/* RANDOM FONT */

function randomFont(){

const fonts=[

"cursive",

"fantasy",

"monospace",

"serif",

"sans-serif"

];

document.body.style.fontFamily=

fonts[Math.floor(Math.random()*fonts.length)];

}

/* ----------------------------- */
/* INVERT */

function invertScreen(){

document.body.style.filter="invert(1)";

setTimeout(()=>{

document.body.style.filter="invert(0)";

},1500);

}

/* ----------------------------- */
/* ZOOM */

function zoomScreen(){

document.body.animate([

{transform:"scale(1)"},

{transform:"scale(1.2)"},

{transform:"scale(.9)"},

{transform:"scale(1)"}

],{

duration:800

});

}

/* ----------------------------- */
/* GLITCH */

function glitch(){

document.body.style.filter=

"hue-rotate("+Math.random()*360+"deg)";

setTimeout(()=>{

document.body.style.filter="";

},1200);

}

/* ----------------------------- */
/* RANDOM TITLE */

function randomTitle(){

const titles=[

"💀 CHAOS MODE",

"🔥 FIRE",

"👻 SPOOKY",

"⚡ GLITCH",

"😂 WHY",

"☣ SYSTEM ERROR",

"🚀 GO CRAZY"

];

document.getElementById("title").innerHTML=

titles[Math.floor(Math.random()*titles.length)];

}

/* ----------------------------- */
/* BUTTON COLOR */

function randomButtonColor(){

const btn=document.getElementById("chaosButton");

btn.style.background=

`hsl(${Math.random()*360},100%,50%)`;

}

/* ----------------------------- */
/* FIRE MODE */

function fireMode(){

document.body.style.background=

"linear-gradient(45deg,#300,#700,#f30,#ff0)";

setTimeout(()=>{

document.body.style.background="";

},2000);

}

/* ----------------------------- */
/* SHRINK BUTTON */

function shrinkButton(){

buttonScale-=0.1;

if(buttonScale<0.5)

buttonScale=0.5;

chaosButton.style.transform=

`scale(${buttonScale})`;

}

/* ----------------------------- */
/* SCREEN SPIN */

function screenSpin(){

document.body.animate([

{transform:"rotate(0deg)"},

{transform:"rotate(360deg)"}

],{

duration:1200

});

}

/* ----------------------------- */
/* POPUP STORM */

function popupStorm(){

for(let i=0;i<8;i++){

setTimeout(()=>{

popupChaos();

},i*150);

}

}

/* ----------------------------- */
/* CHAOS MODE */

function chaosMode(){

screenShake();

confettiBlast();

emojiRain();

lightning();

speak();

}
/* ===================================================
   RUN AWAY BUTTON
=================================================== */

let escapeMode = false;

function runAwayMode(){

    if(escapeMode) return;

    escapeMode = true;

    const btn = document.getElementById("chaosButton");

    btn.style.position="fixed";

    function moveButton(e){

        if(!escapeMode) return;

        const rect = btn.getBoundingClientRect();

        const centerX = rect.left + rect.width/2;
        const centerY = rect.top + rect.height/2;

        const dx = e.clientX-centerX;
        const dy = e.clientY-centerY;

        const distance = Math.sqrt(dx*dx+dy*dy);

        if(distance<170){

            const newX =
            Math.random()*(window.innerWidth-rect.width);

            const newY =
            Math.random()*(window.innerHeight-rect.height);

            btn.style.left=newX+"px";
            btn.style.top=newY+"px";

        }

    }

    document.addEventListener("mousemove",moveButton);

    setTimeout(()=>{

        escapeMode=false;

        document.removeEventListener("mousemove",moveButton);

        btn.style.position="";

        btn.style.left="";
        btn.style.top="";

    },10000);

}
/* ===================================================
   HACKER MODE
=================================================== */

function hackerMode(){

    const old = document.getElementById("hackerScreen");

    if(old) old.remove();

    const screen = document.createElement("div");

    screen.id="hackerScreen";

    screen.style.position="fixed";
    screen.style.left="0";
    screen.style.top="0";
    screen.style.width="100vw";
    screen.style.height="100vh";
    screen.style.background="black";
    screen.style.color="#00ff00";
    screen.style.fontFamily="monospace";
    screen.style.fontSize="22px";
    screen.style.padding="40px";
    screen.style.zIndex="999999";
    screen.style.whiteSpace="pre-line";
    screen.style.overflow="hidden";

    document.body.appendChild(screen);

    const lines=[

"Initializing CHAOS.EXE...",

"Connecting to Secret Server...",

"Bypassing Firewall █",

"Decrypting Passwords ███",

"Injecting Chaos.dll",

"Downloading Memes...",

"ERROR 418 : I'M A TEAPOT",

"Searching Internet History...",

"Finding Embarrassing Photos...",

"FAILED 😂",

"System Restored."

];

let i=0;

function type(){

if(i>=lines.length){

setTimeout(()=>{

screen.remove();

},2000);

return;

}

screen.innerHTML+=lines[i]+"<br>";

screen.scrollTop=screen.scrollHeight;

i++;

setTimeout(type,450);

}

type();

}

/* =========================================================
EVENT ARRAY
========================================================= */

const chaosEffects=[
hackerMode,

runAwayMode,

screenShake,

rotatePage,

rainbow,

growButton,

speak,

lightning,

discoMode,

fakeVirus,

popupChaos,

emojiRain,

fireworks,

matrixMode,

escapeButton,

earthquake,

spinButton,

randomFont,

invertScreen,

zoomScreen,

glitch,

randomTitle,

randomButtonColor,

fireMode,

shrinkButton,

screenSpin,

popupStorm,

chaosMode

];