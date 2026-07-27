/*==================================================

        MRC BOOKING PORTAL
        JavaScript v1.0

==================================================*/

"use strict";

/*==================================================
                ELEMENTS
==================================================*/

const intro = document.getElementById("intro");
const introContent = document.querySelector(".intro-content");
const app = document.getElementById("app");

const bgCanvas = document.getElementById("bgCanvas");
const bgCtx = bgCanvas.getContext("2d");

function resizeCanvas(){

    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

/*==================================================
                MOUSE
==================================================*/

const mouse = {

    x: window.innerWidth / 2,

    y: window.innerHeight / 2

};

window.addEventListener("mousemove",(e)=>{

    mouse.x = e.clientX;
    mouse.y = e.clientY;

});

/*==================================================
                PARTICLES
==================================================*/

class Particle{

    constructor(){

        this.reset();

    }

    reset(){

        this.x=Math.random()*bgCanvas.width;

        this.y=Math.random()*bgCanvas.height;

        this.radius=Math.random()*2+0.5;

        this.speedX=(Math.random()-0.5)*0.25;

        this.speedY=(Math.random()-0.5)*0.25;

        this.alpha=Math.random()*0.6+0.2;

    }

    update(){

        this.x+=this.speedX;

        this.y+=this.speedY;

        if(this.x<0||this.x>bgCanvas.width)
            this.speedX*=-1;

        if(this.y<0||this.y>bgCanvas.height)
            this.speedY*=-1;

    }

    draw(){

        bgCtx.beginPath();

        bgCtx.fillStyle=`rgba(212,175,55,${this.alpha})`;

        bgCtx.shadowColor="#D4AF37";

        bgCtx.shadowBlur=12;

        bgCtx.arc(

            this.x,

            this.y,

            this.radius,

            0,

            Math.PI*2

        );

        bgCtx.fill();

    }

}

/*==================================================
                CREATE PARTICLES
==================================================*/

const particles=[];

for(let i=0;i<50;i++){
    particles.push(new Particle());
}
/*==================================================
            PARTICLE ANIMATION
==================================================*/

function connectParticles(){

    for(let i=0;i<particles.length;i++){

        for(let j=i+1;j<particles.length;j++){

            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;

            const distance = Math.sqrt(dx*dx + dy*dy);

            if(distance < 50){

                bgCtx.beginPath();

                bgCtx.strokeStyle =
                    `rgba(212,175,55,${0.15-(distance/800)})`;

                bgCtx.lineWidth = 1;

                bgCtx.moveTo(
                    particles[i].x,
                    particles[i].y
                );

                bgCtx.lineTo(
                    particles[j].x,
                    particles[j].y
                );

                bgCtx.stroke();

            }

        }

    }

}

/*==================================================
            MOUSE GLOW
==================================================*/

function drawMouseGlow(){

    const gradient = bgCtx.createRadialGradient(

        mouse.x,
        mouse.y,
        0,

        mouse.x,
        mouse.y,
        220

    );

    gradient.addColorStop(
        0,
        "rgba(212,175,55,.18)"
    );

    gradient.addColorStop(
        1,
        "transparent"
    );

    bgCtx.fillStyle = gradient;

    bgCtx.beginPath();

    bgCtx.arc(

        mouse.x,
        mouse.y,
        220,
        0,
        Math.PI*2

    );

    bgCtx.fill();

}

/*==================================================
                ANIMATE
==================================================*/

function animateBackground(){

    bgCtx.clearRect(

        0,
        0,
        bgCanvas.width,
        bgCanvas.height

    );

    drawMouseGlow();

    particles.forEach(p=>{

        p.update();

        p.draw();

    });

    connectParticles();

    requestAnimationFrame(
        animateBackground
    );

}

animateBackground();

/*==================================================
                INTRO
==================================================*/

window.addEventListener("load",()=>{

    setTimeout(()=>{

        intro.style.opacity="0";
        intro.style.transition="1s";

        setTimeout(()=>{

            intro.remove();

            app.style.display="block";

        },1000);

    },4500);

});
/*==================================================
            SMOOTH SCROLL
==================================================*/

document.querySelectorAll('a[href^="#"]').forEach(link=>{

    link.addEventListener("click",function(e){

        const target=document.querySelector(this.getAttribute("href"));

        if(!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior:"smooth",

            block:"start"

        });

    });

});


/*==================================================
            REVEAL ON SCROLL
==================================================*/

const revealElements=document.querySelectorAll(

".facility-card,.stat-card,.cta-content"

);

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:.15
});

revealElements.forEach(el=>{

    el.style.opacity="0";

    el.style.transform="translateY(50px)";

    el.style.transition="all .8s ease";

    observer.observe(el);

});


/*==================================================
            NUMBER COUNTER
==================================================*/

const counters=document.querySelectorAll(".stat-card h2");

let counted=false;

function runCounters(){

    if(counted) return;

    const section=document.querySelector(".stats");

    if(!section) return;

    const rect=section.getBoundingClientRect();

    if(rect.top<window.innerHeight-100){

        counted=true;

        counters.forEach(counter=>{

            const text=counter.innerText;

            const target=parseInt(text.replace(/\D/g,""));

            const suffix=text.replace(/[0-9]/g,"");

            let value=0;

            const increment=Math.max(1,Math.ceil(target/120));

            const timer=setInterval(()=>{

                value+=increment;

                if(value>=target){

                    value=target;

                    clearInterval(timer);

                }

                counter.innerText=value+suffix;

            },18);

        });

    }

}

window.addEventListener("scroll",runCounters);


/*==================================================
            ACTIVE NAVIGATION
==================================================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-120;

        if(pageYOffset>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});


/*==================================================
            BUTTON RIPPLE
==================================================*/

document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("click",function(e){

        const ripple=document.createElement("span");

        const size=Math.max(

            this.clientWidth,

            this.clientHeight

        );

        ripple.style.width=size+"px";

        ripple.style.height=size+"px";

        ripple.style.left=

            e.offsetX-size/2+"px";

        ripple.style.top=

            e.offsetY-size/2+"px";

        ripple.className="ripple";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});
/*==================================================
            MAGNETIC BUTTONS
==================================================*/

document.querySelectorAll(
".primary-btn,.secondary-btn,.nav-btn,#startBooking"
).forEach(button=>{

    button.addEventListener("mousemove",e=>{

        const rect=button.getBoundingClientRect();

        const x=e.clientX-rect.left-rect.width/2;

        const y=e.clientY-rect.top-rect.height/2;

        button.style.transform=
            `translate(${x*0.12}px,${y*0.12}px)`;

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="translate(0,0)";

    });

});


/*==================================================
            3D CARD EFFECT
==================================================*/

document.querySelectorAll(
".facility-card,.studio-card,.stat-card"
).forEach(card=>{

    card.addEventListener("mousemove",e=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateY=(x-rect.width/2)/20;

        const rotateX=(rect.height/2-y)/20;

        card.style.transform=
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="";

    });

});


/*==================================================
            HEADER SHADOW
==================================================*/

const header=document.getElementById("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>60){

        header.style.background="rgba(0,0,0,.70)";
        header.style.boxShadow=
            "0 10px 30px rgba(0,0,0,.35)";

    }else{

        header.style.background="rgba(0,0,0,.35)";
        header.style.boxShadow="none";

    }

});


/*==================================================
            BOOK BUTTON
==================================================*/

document.querySelectorAll(
".primary-btn,.nav-btn,#startBooking"
).forEach(btn=>{

    btn.addEventListener("click",()=>{

        alert(
`Booking module will be connected in the next version.

Media Resource Center
Gayatri Vidya Parishad College of Engineering`
        );

    });

});


/*==================================================
            FOOTER YEAR
==================================================*/

const year=document.getElementById("year");

if(year){

    year.textContent=new Date().getFullYear();

}