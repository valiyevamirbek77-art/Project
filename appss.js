function toggleMenu() {
    const menu = document.getElementById('menu');
    if (menu.style.display === 'block') {
        menu.style.display = 'none';
    } else {
        menu.style.display = 'block';
    }
}

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const websiteInput = document.getElementById("website");
const messageInput = document.getElementById("message");
const button = document.getElementById("onclick");

let qavs = [];

button.onclick = () => {
    const yoz = {
        name: nameInput.value,
        email: emailInput.value,
        website: websiteInput.value,
        message: messageInput.value
    };         
    
    qavs.push(yoz);
    console.log(qavs);
};