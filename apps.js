function toggleMenu() {
    const menu = document.getElementById('menu');
    if (menu.style.display === 'block') {
        menu.style.display = 'none';
    } else {
        menu.style.display = 'block';
    }
}

   const slider = document.querySelector("#slider");
const slides = document.querySelectorAll(".slide"); 

let index = 0; 

function update() {
    slider.style.transform = `translateX(-${index * 33}%)`;
}

setInterval(() => {
    index = (index + 1) % slides.length;
    update();
}, 3000);