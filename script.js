/* ================= SLIDE SYSTEM ================= */

const slides = document.querySelectorAll(".slide");
let currentSlide = 0;
const music = document.getElementById("albumMusic");

function goToSlide(index){

  slides.forEach((slide,i)=>{
    slide.classList.remove("active","prev");
    if(i < index){
      slide.classList.add("prev");
    }
  });

  currentSlide = index;
  slides[currentSlide].classList.add("active");

  // 🎵 Musik hanya di slide album (index 3)
  if(currentSlide === 3){
    if(music){
      music.play().catch(()=>{});
    }
  }else{
    if(music){
      music.pause();
      music.currentTime = 0;
    }
  }
}

function goNext(){
  if(currentSlide < slides.length - 1){
    goToSlide(currentSlide + 1);
  }
}

/* ================= HEART CLICK EFFECT ================= */

document.addEventListener("click", function(e){
  createHeart(e.clientX, e.clientY);
});

function createHeart(x,y){
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";
  heart.style.left = x + "px";
  heart.style.top = y + "px";
  document.body.appendChild(heart);

  setTimeout(()=>{
    heart.remove();
  },1500);
}

/* ================= SLIDE 1 MESSAGE ================= */
/* ================= SLIDE 1 MESSAGE ================= */

document.addEventListener("DOMContentLoaded", function(){

  const btnKlik = document.querySelector(".btn-love");
  const loveMessage = document.getElementById("loveMessage");

  if(btnKlik && loveMessage){
    btnKlik.addEventListener("click", function(){
      loveMessage.classList.add("show");
      loveMessage.classList.add("glow");
    });
  }

});

/* ================= SLIDE 2 DYNAMIC TEXT ================= */

const messages = [
  "Setiap hari bersamamu selalu berbeda 💫",
  "Hal kecil jadi berarti kalau sama kamu 🤍",
  "Aku bersyukur bisa kenal kamu 💕",
  "Dan ini baru awal dari cerita kita ✨"
];

let textIndex = 0;

function changeText(){
  const text = document.getElementById("dynamicText");

  if(text){
    text.textContent = messages[textIndex];

    // tambahkan glow
    text.classList.remove("glow2");
    void text.offsetWidth; // reset animasi
    text.classList.add("glow2");

    textIndex++;
    if(textIndex >= messages.length){
      textIndex = 0;
    }
  }
}

/* ================= BRANKAS ================= */

let input = "";
const CORRECT_PIN = "111124";

function press(num){
  if(input.length < 6){
    input += num;
    updateDisplay();
  }
}

function updateDisplay(){
  document.getElementById("display").innerText =
    "•".repeat(input.length) + "_".repeat(6 - input.length);
}

function resetPin(){
  input="";
  updateDisplay();
}

function checkPin(){
  if(input === CORRECT_PIN){
    document.getElementById("status").innerText="TERBUKA";
    setTimeout(()=>{ goToSlide(1); },500);
  }else{
    document.getElementById("status").innerText="PIN SALAH";
    resetPin();
  }
}

/* ================= ALBUM ================= */

let pageIndex=0;
const pages=document.querySelectorAll(".page");

function showPage(){
  pages.forEach(p=>p.classList.remove("active"));
  pages[pageIndex].classList.add("active");
  typeText();
}

function nextPage(){
  if(pageIndex < pages.length-1){
    pageIndex++;
    showPage();
  }
}

function prevPage(){
  if(pageIndex > 0){
    pageIndex--;
    showPage();
  }
}

/* ================= TYPING EFFECT ================= */

function typeText(){
  const texts=pages[pageIndex].querySelectorAll(".text");

  texts.forEach(el=>{
    const text=el.dataset.text;
    el.textContent="";
    let i=0;

    const interval=setInterval(()=>{
      if(i<text.length){
        el.textContent+=text[i++];
      }else{
        clearInterval(interval);
      }
    },40);
  });
}

showPage();

/* ================= DETEKSI SLIDE ALBUM ================= */

const albumSlide=document.getElementById("album-slide");

const observer=new MutationObserver(()=>{
  if(albumSlide.classList.contains("active")){
    showPage();
  }
});

observer.observe(albumSlide,{
  attributes:true,
  attributeFilter:["class"]
});

/* ===== FLOATING PARTICLES ===== */

function createParticle(){
  const particle = document.createElement("div");
  particle.style.position="fixed";
  particle.style.width="4px";
  particle.style.height="4px";
  particle.style.borderRadius="50%";
  particle.style.background="rgba(255,255,255,0.6)";
  particle.style.left=Math.random()*100+"vw";
  particle.style.top="100vh";
  particle.style.pointerEvents="none";
  particle.style.zIndex="1";

  document.body.appendChild(particle);

  let move=setInterval(()=>{
    particle.style.top=parseFloat(particle.style.top)-1+"px";
  },20);

  setTimeout(()=>{
    clearInterval(move);
    particle.remove();
  },5000);
}

setInterval(createParticle, 500);

/* ===== SPARKLE EFFECT ===== */

function createSparkle(){
  const sparkle=document.createElement("div");
  sparkle.style.position="fixed";
  sparkle.style.width="3px";
  sparkle.style.height="3px";
  sparkle.style.borderRadius="50%";
  sparkle.style.background="white";
  sparkle.style.boxShadow="0 0 10px white";
  sparkle.style.left=Math.random()*100+"vw";
  sparkle.style.top=Math.random()*100+"vh";
  sparkle.style.opacity="0.8";
  sparkle.style.pointerEvents="none";

  document.body.appendChild(sparkle);

  setTimeout(()=>{
    sparkle.remove();
  },1500);
}

setInterval(createSparkle,400);

/* ===== FLOATING SOFT HEART ===== */

function floatingHeart(){
  const heart=document.createElement("div");
  heart.innerHTML="💗";
  heart.style.position="fixed";
  heart.style.left=Math.random()*100+"vw";
  heart.style.bottom="-20px";
  heart.style.fontSize=(Math.random()*10+15)+"px";
  heart.style.opacity="0.6";
  heart.style.pointerEvents="none";
  heart.style.transition="5s linear";

  document.body.appendChild(heart);

  setTimeout(()=>{
    heart.style.bottom="100vh";
    heart.style.opacity="0";
  },50);

  setTimeout(()=>{
    heart.remove();
  },5000);
}

setInterval(floatingHeart,2000);
