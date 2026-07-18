/*=========================================================
                FOR MY CHOTI ❤️
            Premium Birthday Website
=========================================================*/

/*=========================================================
                    ELEMENTS
=========================================================*/

const loader = document.getElementById("loader");

const welcome = document.getElementById("welcome");

const passwordSection = document.getElementById("passwordSection");

const giftSection = document.getElementById("giftSection");

const envelopeSection = document.getElementById("envelopeSection");

const letterSection = document.getElementById("letterSection");

const gallerySection = document.getElementById("gallerySection");

const timelineSection = document.getElementById("timelineSection");

const finalSection = document.getElementById("finalSection");

const bgMusic = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

const startBtn = document.getElementById("startBtn");

const passwordInput = document.getElementById("passwordInput");

const passwordBtn = document.getElementById("passwordBtn");

const passwordMessage = document.getElementById("passwordMessage");

/*=========================================================
                    INITIALIZE
=========================================================*/

window.addEventListener("load", initialize);

function initialize() {

    startLoader();

    setupMusic();

    setupCursorGlow();

    setupEvents();

}

/*=========================================================
                    LOADER
=========================================================*/

function startLoader() {

    loader.classList.remove("hidden");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

            welcome.classList.remove("hidden");

            welcome.classList.add("fade-in");

        }, 700);

    }, 2500);

}

/*=========================================================
                    MUSIC
=========================================================*/

function setupMusic() {

    bgMusic.volume = 0.35;

    bgMusic.addEventListener("loadedmetadata", () => {
    bgMusic.currentTime = 28;
    });

    musicBtn.addEventListener("click", () => {

        if (bgMusic.paused) {

    bgMusic.currentTime = 28;   // Skip first 23 seconds

    bgMusic.play();

    musicBtn.classList.add("playing");

    musicBtn.innerHTML = "🎵";

}

        else {

            bgMusic.pause();

            musicBtn.classList.remove("playing");

            musicBtn.innerHTML = "🔇";

        }

    });

}

/*=========================================================
                CURSOR GLOW
=========================================================*/

function setupCursorGlow() {

    const glow = document.getElementById("cursor-glow");

    document.addEventListener("mousemove", (e) => {

        glow.style.left = e.clientX + "px";

        glow.style.top = e.clientY + "px";

    });

}

/*=========================================================
                EVENTS
=========================================================*/

function setupEvents() {

    startBtn.addEventListener("click", showPassword);

    passwordBtn.addEventListener("click", checkPassword);

    passwordInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {

            checkPassword();

        }

    });

}

/*=========================================================
            SHOW PASSWORD
=========================================================*/

function showPassword() {

    if (bgMusic.paused) {

        bgMusic.currentTime = 25;
bgMusic.volume = 0;

bgMusic.play().then(() => {

    let vol = 0;

    const fade = setInterval(() => {

        vol += 0.02;

        bgMusic.volume = Math.min(vol, 0.35);

        if(vol >= 0.35){
            clearInterval(fade);
        }

    },150);

    musicBtn.classList.add("playing");
    musicBtn.innerHTML = "🎵";

    }).catch(err => console.log(err));

    }

    fadeToNextSection(
        welcome,
        passwordSection
    );

}

/*=========================================================
            PASSWORD CHECK
=========================================================*/

function checkPassword() {

    const password = passwordInput.value.trim();

    if (password === "2807") {

        passwordMessage.textContent = "❤️ Welcome Choti ❤️";

        if(typeof confetti !== "undefined")
        {

            confetti({

                        particleCount:180,
                        spread:90,
                        origin:{y:0.6}

                    });

        }

        passwordInput.disabled = true;

        passwordBtn.disabled = true;

        setTimeout(() => {

            fadeToNextSection(

                passwordSection,

                giftSection

            );

        }, 1200);

    }

    else {

        passwordMessage.textContent = "❌ Wrong Password";

        passwordMessage.className = "error";

        passwordInput.classList.remove("shake");

        void passwordInput.offsetWidth;

        passwordInput.classList.add("shake");

    }

}

/*=========================================================
            SECTION TRANSITION
=========================================================*/

function fadeToNextSection(current, next) {

    current.classList.add("hidden");

    next.classList.remove("hidden");

    next.classList.add("fade-in");

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}
/*=========================================================
                    GIFT MODULE
=========================================================*/

const giftBox = document.getElementById("giftBox");

giftBox.addEventListener("click", openGift);

function openGift(){

    if(giftBox.classList.contains("open")) return;

    giftBox.classList.add("open");

    createGiftSparkles();

    setTimeout(()=>{

        fadeToNextSection(

            giftSection,

            envelopeSection

        );

    },2200);

}

/*=========================================================
                GIFT SPARKLES
=========================================================*/

function createGiftSparkles(){

    for(let i=0;i<40;i++){

        const spark=document.createElement("div");

        spark.className="gift-spark";

        spark.style.left=(Math.random()*220)+"px";

        spark.style.top=(Math.random()*180)+"px";

        spark.style.background=

            `hsl(${Math.random()*360},100%,75%)`;

        spark.style.transform=

            `rotate(${Math.random()*360}deg)`;

        giftBox.appendChild(spark);

        const x=(Math.random()-.5)*320;

        const y=(Math.random()-.5)*320;

        spark.animate([

            {

                transform:"translate(0,0) scale(1)",

                opacity:1

            },

            {

                transform:`translate(${x}px,${y}px) scale(0)`,

                opacity:0

            }

        ],{

            duration:1500,

            easing:"ease-out"

        });

        setTimeout(()=>{

            spark.remove();

        },1500);

    }

}

/*=========================================================
                ENVELOPE
=========================================================*/

const envelope=document.getElementById("envelope");

envelope.addEventListener("click",openEnvelope);

function openEnvelope(){

    if(envelope.classList.contains("open")) return;

    envelope.classList.add("open");

    setTimeout(()=>{

        fadeToNextSection(

            envelopeSection,

            letterSection

        );

        startTypewriter();

    },1800);

}

/*=========================================================
                TYPEWRITER
=========================================================*/

const typewriter=document.getElementById("typewriter");

const letterLines=[

"Dear Choti ❤️",

"",

"Thank you for always filling my life with happiness and laughter.",

"",

"No matter how much we fight,",

"you'll always be my favorite person.",

"",

"I hope you always stay happy,",

"keep smiling,",

"and achieve all your dreams.",

"",

"You'll always have a special place in my heart.",

"",

"❤️ Love You Forever ❤️",

"",

"— Your Brother"

];

function startTypewriter(){

    typewriter.innerHTML="";

    writeLine(0);

}

function writeLine(index){

    if(index>=letterLines.length) return;

    const p=document.createElement("p");

    typewriter.appendChild(p);

    let char=0;

    function typeChar(){

        if(char<letterLines[index].length){

            p.textContent+=letterLines[index][char];

            char++;

            setTimeout(typeChar,35);

        }

        else{

            setTimeout(()=>{

                writeLine(index+1);

            },250);

        }

    }

    typeChar();

}

/*=========================================================
                NEXT GALLERY
=========================================================*/

const nextGallery=document.getElementById("nextGallery");

nextGallery.addEventListener("click",()=>{

    fadeToNextSection(

        letterSection,

        gallerySection

    );

});

/*=========================================================
                GALLERY
=========================================================*/

const galleryImages=document.querySelectorAll(".gallery img");

const lightbox=document.getElementById("lightbox");

const lightboxImage=document.querySelector("#lightbox img");

const closeLightbox=document.getElementById("closeLightbox");

let currentImage=0;

galleryImages.forEach((image,index)=>{

    image.addEventListener("click",()=>{

        currentImage=index;

        openLightbox(index);

    });

});

function openLightbox(index){

    lightboxImage.src=galleryImages[index].src;

    lightbox.classList.add("active");

}

function closeGallery(){

    lightbox.classList.remove("active");

}

closeLightbox.addEventListener("click",closeGallery);

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        closeGallery();

    }

});

/*=========================================================
                KEYBOARD
=========================================================*/

document.addEventListener("keydown",(event)=>{

    if(!lightbox.classList.contains("active")) return;

    switch(event.key){

        case "ArrowRight":

            currentImage++;

            if(currentImage>=galleryImages.length){

                currentImage=0;

            }

            openLightbox(currentImage);

            break;

        case "ArrowLeft":

            currentImage--;

            if(currentImage<0){

                currentImage=galleryImages.length-1;

            }

            openLightbox(currentImage);

            break;

        case "Escape":

            closeGallery();

            break;

    }

});

/*=========================================================
                NEXT TIMELINE
=========================================================*/

const nextTimeline=document.getElementById("nextTimeline");

nextTimeline.addEventListener("click",()=>{

    fadeToNextSection(

        gallerySection,

        timelineSection

    );

});
/*=========================================================
                FINAL SURPRISE
=========================================================*/

const finishBtn = document.getElementById("finishBtn");

const replayBtn = document.getElementById("replayBtn");

finishBtn.addEventListener("click", () => {

    fadeToNextSection(

        timelineSection,

        finalSection

    );

    startCelebration();

});

/*=========================================================
                REPLAY
=========================================================*/

replayBtn.addEventListener("click", () => {

    location.reload();

});

/*=========================================================
                CELEBRATION
=========================================================*/

let heartInterval;

let petalInterval;

let sparkleInterval;

function startCelebration(){

    // Fireworks
    launchFireworks();
    const fireworkInterval = setInterval(launchFireworks,1500);

    // Confetti
    startConfetti();

    // Create 30 hearts immediately
    for(let i=0;i<30;i++){

        setTimeout(createHeart,i*80);

    }

    // Keep creating hearts
    heartInterval = setInterval(createHeart,150);

    // Falling petals
    petalInterval = setInterval(createPetal,800);

    // Sparkles
    sparkleInterval = setInterval(createSparkle,250);

    // Stop everything after 15 seconds
    setTimeout(()=>{

        clearInterval(fireworkInterval);
        clearInterval(heartInterval);
        clearInterval(petalInterval);
        clearInterval(sparkleInterval);

        document.body.style.transition = "background 2s ease";
        document.body.style.background = "#000";

    },15000);

}

/*=========================================================
                HEARTS
=========================================================*/

const heartsContainer = document.getElementById("hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*100+"vw";

    heart.style.fontSize =

        (18+Math.random()*20)+"px";

    heart.style.animationDuration =

        (4+Math.random()*3)+"s";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },7000);

}

/*=========================================================
                PETALS
=========================================================*/

const petalsContainer = document.getElementById("petals");

function createPetal(){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.style.left=Math.random()*100+"vw";

    petal.style.animationDuration=

        (6+Math.random()*4)+"s";

    petalsContainer.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },10000);

}

/*=========================================================
                SPARKLES
=========================================================*/

const sparklesContainer=document.getElementById("sparkles");

function createSparkle(){

    const sparkle=document.createElement("div");

    sparkle.className="sparkle";

    sparkle.style.left=Math.random()*100+"vw";

    sparkle.style.top=Math.random()*100+"vh";

    sparklesContainer.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },1200);

}

/*=========================================================
                FIREWORKS
=========================================================*/

function launchFireworks(){

    if(typeof confetti==="undefined") return;

    confetti({

        particleCount:220,

        spread:120,

        origin:{y:.6}

    });

}

/*=========================================================
                CONTINUOUS CONFETTI
=========================================================*/

function startConfetti(){

    if(typeof confetti==="undefined") return;

    const duration=6000;

    const end=Date.now()+duration;

    (function frame(){

        confetti({

            particleCount:4,

            angle:60,

            spread:60,

            origin:{x:0}

        });

        confetti({

            particleCount:4,

            angle:120,

            spread:60,

            origin:{x:1}

        });

        if(Date.now()<end){

            requestAnimationFrame(frame);

        }

    })();

}

/*=========================================================
                FINAL HEART
=========================================================*/

setTimeout(()=>{

    const heart=document.querySelector(".final-heart");

    if(heart){

        heart.classList.add("heartbeat");

    }

},2000);

/*=========================================================
                AUTO MUSIC
=========================================================*/


/*=========================================================
                SAFETY CHECK
=========================================================*/

window.addEventListener("error",(event)=>{

    console.error("Website Error:",event.message);

});

/*=========================================================
                    THE END ❤️
=========================================================*/

console.log("%c❤️ Happy Birthday Choti ❤️",
"color:#ff5ea8;font-size:22px;font-weight:bold;");
/*==============================
        STARS
==============================*/

const stars = document.getElementById("stars");

for(let i=0;i<120;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    star.style.animationDelay=
        Math.random()*2+"s";

    star.style.animationDuration=
        (1+Math.random()*3)+"s";

    stars.appendChild(star);

}

/*==============================
    SHOOTING STAR
==============================*/

setInterval(()=>{

    const shooting=document.createElement("div");

    shooting.className="shooting-star";

    shooting.style.left=
        (60+Math.random()*40)+"vw";

    shooting.style.top=
        Math.random()*40+"vh";

    document
        .getElementById("night-sky")
        .appendChild(shooting);

    setTimeout(()=>{

        shooting.remove();

    },1200);

},7000);
/*==============================
      FLOATING BALLOONS
==============================*/

const balloonContainer = document.getElementById("balloons");

const balloonColors = [
    "#ff5ea8",
    "#ff7eb6",
    "#ffd166",
    "#7dd3fc",
    "#c084fc",
    "#ffffff"
];

function createBalloon(){

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.style.left = Math.random()*100 + "vw";

    balloon.style.background =
        balloonColors[
            Math.floor(Math.random()*balloonColors.length)
        ];

    balloon.style.animationDuration =
        (12 + Math.random()*8) + "s";

    balloon.style.transform =
        `scale(${0.7 + Math.random()*0.6})`;

    balloonContainer.appendChild(balloon);

    setTimeout(()=>{
        balloon.remove();
    },22000);

}

setInterval(createBalloon,2500);