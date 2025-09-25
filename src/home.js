export default function loadHome() {
    const content = document.getElementById('content');

    const homeDiv = document.createElement('div');
    homeDiv.innerHTML = `
        <h1>Welcome to JS Restaurant</h1>
        <p>Experience the best JavaScript cuisine in town!</p>
        <img src="https://via.placeholder.com/600x400" alt="Delicious food">
    `;

    content.appendChild(homeDiv);
}   
