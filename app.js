function islom() {
  const menu = document.getElementById('menu');
  if (menu.style.display === 'block') {
    menu.style.display = 'none';
  } else {
    menu.style.display = 'block';
  }
}

const btn = document.querySelector('.burger-btn');
btn.addEventListener('click', islom); 

const Title = document.getElementById("hero-title");
const Text = document.getElementById("hero-text");

const matnlar = [
  { title: "VIDEOGRAPHER’S<br>PORTFOLIO", text: "FOR WEBSITE AND VIDEO EDITING" },
  { title: "VIDEOGRAPHER’S<br>PORTFOLIO", text: "CREATIVE VIDEO SOLUTIONS" },
  { title: "VIDEOGRAPHER’S<br>PORTFOLIO", text: "PROFESSIONAL VIDEO EDITING" },
];

let slaydIndex = 0;

function Yangila() {
  Title.innerHTML = matnlar[slaydIndex].title;
  Text.innerHTML = matnlar[slaydIndex].text;   
}

setInterval(() => {
  slaydIndex++;
  if (slaydIndex >= matnlar.length) slaydIndex = 0;
  Yangila();
},3000);

const slider = document.querySelector("#slider");
const slides = document.querySelectorAll(".slide");

let index = 0;
function update() {
  slider.style.transform = `translateX(-${index * 35}% )`;
}         

setInterval(() => {
  index = (index + 1) % slides.length;
  update();
}, 3000); 