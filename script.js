// =====================================
// FELIZ ANIVERSÁRIO ❤️
// Desenvolvido com amor por Davi
// =====================================

const hero = document.querySelector(".hero");
const content = document.getElementById("content");
const startBtn = document.getElementById("startBtn");

const music = document.getElementById("music");

const paragraphs = document.querySelectorAll("#typedText p, #typedText h3, #typedText h2");

let current = 0;

// =====================================
// Esconde todos os textos
// =====================================

paragraphs.forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
});

// =====================================
// Botão inicial
// =====================================

startBtn.addEventListener("click", () => {

    hero.style.opacity = "0";

    setTimeout(() => {

        hero.style.display = "none";

        content.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        revealParagraph(0);

        // Música (caso queira usar)
        /*
        if(music){
            music.play().catch(()=>{});
        }
        */

    }, 1200);

});

// =====================================
// Revelar parágrafos
// =====================================

function revealParagraph(index){

    if(index >= paragraphs.length){
        return;
    }

    const element = paragraphs[index];

    element.style.transition = ".8s";

    element.style.opacity = "1";
    element.style.transform = "translateY(0)";

}

// =====================================
// Scroll revela textos
// =====================================

window.addEventListener("scroll", () => {

    if(current >= paragraphs.length)
        return;

    const trigger = window.innerHeight * 0.80;

    const top = paragraphs[current].getBoundingClientRect().top;

    if(top < trigger){

        revealParagraph(current);

        current++;

    }

});

// =====================================
// Fotos aparecendo suavemente
// =====================================

const images = document.querySelectorAll(".photo-section img");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.25
});

images.forEach(img=>observer.observe(img));

// =====================================
// Chuva de Corações
// =====================================

const heartsContainer = document.querySelector(".hearts");

function createHeart(){

    const heart = document.createElement("span");

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(12+Math.random()*20)+"px";

    heart.style.animationDuration=(5+Math.random()*6)+"s";

    heart.style.opacity=Math.random();

    heartsContainer.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },11000);

}

setInterval(createHeart,700);

// =====================================
// Estrelas
// =====================================

const background=document.querySelector(".background");

for(let i=0;i<80;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    star.style.animationDelay=Math.random()*5+"s";

    star.style.animationDuration=(2+Math.random()*3)+"s";

    background.appendChild(star);

}

// =====================================
// Mensagem Final
// =====================================

const ending=document.querySelector(".ending");

const endingObserver=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            ending.classList.add("active");

            confettiExplosion();

        }

    });

},{
    threshold:.5
});

endingObserver.observe(ending);

// =====================================
// Confetes
// =====================================

function confettiExplosion(){

    for(let i=0;i<120;i++){

        const confetti=document.createElement("div");

        confetti.className="confetti";

        confetti.style.left=Math.random()*100+"vw";

        confetti.style.top="-30px";

        confetti.style.animationDuration=(3+Math.random()*3)+"s";

        confetti.style.transform=`rotate(${Math.random()*360}deg)`;

        document.body.appendChild(confetti);

        setTimeout(()=>{
            confetti.remove();
        },6000);

    }

}

// =====================================
// Botão voltar ao topo
// =====================================

const topButton=document.createElement("button");

topButton.innerHTML="❤️";

topButton.id="topButton";

document.body.appendChild(topButton);

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

window.addEventListener("scroll",()=>{

    if(window.scrollY>600){

        topButton.classList.add("visible");

    }else{

        topButton.classList.remove("visible");

    }

});

// =====================================
// Vibração (iPhone compatível se suportado)
// =====================================

document.addEventListener("click",()=>{

    if(navigator.vibrate){

        navigator.vibrate(15);

    }

},{once:true});

// =====================================
// Console ❤️
// =====================================

console.log(`
❤️

Se você está lendo isso...

É porque existe alguém muito especial.

Feliz aniversário, Ana!

❤️
`);