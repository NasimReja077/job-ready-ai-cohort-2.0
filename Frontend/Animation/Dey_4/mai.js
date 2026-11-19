import gsap from "gsap";
import "./style.css";

const play = document.querySelector(".play");
const pause = document.querySelector(".pause");
const restart = document.querySelector(".restart");
const reverse = document.querySelector(".reverse");
const seek = document.querySelector(".seek");

const t1 = gsap.timeline({paused: true});

t1.to(".box", {
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
    delay: 0.6,
}).to(".box1", {
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
},).to(".box2", {
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
}).addLabel('nasim')
.to(".box3", {
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
});

play.addEventListener("click", () => {
    t1.play();
})

pause.addEventListener("click", () => {
    t1.pause();
})

restart.addEventListener("click", () => {
    t1.restart();
})

reverse.addEventListener("click", () => {
    t1.reverse();
})

seek.addEventListener("click", () => {
    // t1.seek(2);
    t1.seek("nasim");
})
// Timeline 


// Nest timelines

// Loading Timeline
const loadingTimeline = () => {
    return gsap.timeline().to(Element, {});
};

// Navbar Timeline
const navbarTimeline = () => {
    return gsap.timeline();
};

// master timeline
const master = gsap.timeline();
master.add(loadingTimeline, "-=0.4").add(navbarTimeline);