const contactForm = document.getElementById('cafeContactForm');
const contactMessage = document.getElementById('cafeFormMessage');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('nombre').value.trim();
    contactMessage.textContent = `Gracias, ${name}. Tu mensaje quedó validado localmente; esta práctica no envía datos.`;
    contactForm.reset();
});
