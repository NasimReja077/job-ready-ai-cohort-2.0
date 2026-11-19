import gsap from "gsap";
import "./style.css";


// gsap.to('.box', {
//     x: 1500,
//     duration: 1.3,
//     ease: 'power4.out',
//     delay: 0.6,
//     stagger: -0.1,
// })


// gsap.to('.box', {
//     x: 1500,
//     duration: 1.3,
//     ease: 'power4.out',
//     delay: 0.6,
//     stagger: {
//         each: 0.1,
//         // from: 'center'
//         // from: 'edges'
//         from: 'random'
//     }
// })


// gsap.from("h1 span", {
//     yPercent: 100,
//     opacity: 0,
//     duration: 1.5,
//     ease: "expo.out",
//     // stagger: 0.08
//     // stagger: -0.08
//     stagger: {
//         each: 0.08,
//         from: 'edges' // random
//     }
// })

// Timeline


// gsap.to(".box", {
//     x: 1200,
//     duration: 1.3,
//     ease: "power4.out",
//     delay: 0.6,
// });


// gsap.to(".box1", {
//     x: 1200,
//     duration: 1.3,
//     ease: "power4.out",
//     delay: 1.9,
// });


// const t1 = gsap.timeline();

// t1.to(".box", {
//     x: 1200,
//     duration: 1.3,
//     ease: "power4.out",
//     delay: 0.6,
// }).to(".box1", {
//     x: 1200,
//     duration: 1.3,
//     ease: "power4.out",
// }).to(".box2", {
//     x: 1200,
//     duration: 1.3,
//     ease: "power4.out",
// }).to(".box3", {
//     x: 1200,
//     duration: 1.3,
//     ease: "power4.out",
// });


// position parameter 

const t1 = gsap.timeline();

t1.to(".box", {
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
    delay: 0.6,
}).to(".box1", {
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
}, 
// "nasim",
).to(".box2", {
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
}, 
// "<0.4",
// "+=0.3",
).to(".box3", {
    x: 1200,
    duration: 1.3,
    ease: "power4.out",
},
// "nasim",
"nasim-=0.3", 
);