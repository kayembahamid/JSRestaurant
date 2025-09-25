export default function loadContact() {
    const content = document.getElementById('content');

    const contactDiv = document.createElement('div');
    contactDiv.innerHTML = `
        <h1>Contact Us</h1>
        <p>Email:</p>
        <p> 123-456-7890</p>
        <p>Address:</p>
        <p> 123 JavaScript Lane, Web City, Internet</p>
        <img src="https://via.placeholder.com/600x400" alt="Contact us">
    `;

    content.appendChild(contactDiv);
} 