/* =================================
   ZUA BIRTHDAY WEBSITE
   SCRIPT.JS - PART 1
================================= */


/* =================================
   THREE.JS STAR BACKGROUND
================================= */

const canvas = document.getElementById("bg");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);


camera.position.z = 5;


// Stars

const starGeometry = new THREE.BufferGeometry();

const starCount = 1200;

const starPositions = [];


for(let i = 0; i < starCount; i++){

    starPositions.push(
        (Math.random()-0.5)*200,
        (Math.random()-0.5)*200,
        (Math.random()-0.5)*200
    );

}


starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(
        starPositions,
        3
    )
);


const starMaterial = new THREE.PointsMaterial({

    color:0xffffff,
    size:0.12

});


const stars = new THREE.Points(
    starGeometry,
    starMaterial
);


scene.add(stars);



function animateStars(){

    requestAnimationFrame(animateStars);

    stars.rotation.y += 0.0008;
    stars.rotation.x += 0.0003;

    renderer.render(
        scene,
        camera
    );

}


animateStars();




window.addEventListener(
"resize",
()=>{

camera.aspect =
window.innerWidth /
window.innerHeight;

camera.updateProjectionMatrix();


renderer.setSize(
window.innerWidth,
window.innerHeight
);


});





/* =================================
   BACKGROUND MUSIC CONTROL
================================= */


const music =
document.getElementById("bgMusic");


const musicBtn =
document.getElementById("musicBtn");


let musicPlaying = false;



musicBtn.addEventListener(
"click",
()=>{


if(!musicPlaying){

    music.play();

    musicBtn.innerHTML =
    "⏸ Pause Music";

    musicPlaying=true;

}

else{

    music.pause();

    musicBtn.innerHTML =
    "🎵 Play Background Music";

    musicPlaying=false;

}


});





/* =================================
   PHOTO CARD 3D EFFECT
================================= */


const cards =
document.querySelectorAll(".card");


cards.forEach(card=>{


card.addEventListener(
"mousemove",
(e)=>{


const rect =
card.getBoundingClientRect();


const x =
e.clientX - rect.left;


const y =
e.clientY - rect.top;



const rotateX =
((y / rect.height)-0.5)*20;


const rotateY =
((x / rect.width)-0.5)*20;



card.style.transform =
`
rotateX(${-rotateX}deg)
rotateY(${rotateY}deg)
scale(1.05)
`;



});



card.addEventListener(
"mouseleave",
()=>{


card.style.transform =
`
rotateX(0deg)
rotateY(0deg)
scale(1)
`;


});



});





/* =================================
   GSAP TITLE ANIMATION
================================= */


gsap.from(
".title",
{

opacity:0,

y:80,

duration:2,

ease:"power4.out"

});


gsap.from(
".subtitle",
{

opacity:0,

delay:1,

y:30,

duration:1.5

});


gsap.from(
".startBtn",
{

opacity:0,

delay:1.5,

scale:0.5,

duration:1

});
