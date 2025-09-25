import loadHome from './home.js';
import loadMenu from './menu.js';
import loadContact from './contact';

function clearContent() {
    document.getElementById('content').innerHTML = '';
}

document.getElementById('homeBtn').addEventListener("click", () => {
    clearContent();
    loadHome();
});

document.getElementById('menuBtn').addEventListener("click", () => {
    clearContent();
    loadMenu();
});

document.getElementById('contactBtn').addEventListener("click", () => {
    clearContent();
    loadContact();
});

// Load home by default
loadHome();
