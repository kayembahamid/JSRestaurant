export default function loadMenu() {
    const content = document.getElementById('content');

    const menuDiv = document.createElement('div');
    menuDiv.innerHTML = `
        <h1>Our Menu</h1>
        <ul>
            <li>JavaScript Salad - $10</li>
            <li>Node.js Noodles - $15</li>
            <li>React Roast - $20</li>
            <li>Vue Veggie Platter - $12</li>
        </ul>
        <img src="https://via.placeholder.com/600x400" alt="Menu items">
    `;

    content.appendChild(menuDiv);
}   