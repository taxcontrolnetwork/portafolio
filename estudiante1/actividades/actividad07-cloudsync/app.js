const planForm = document.getElementById('planForm');
const planMessage = document.getElementById('planMessage');
const selectedPlan = document.getElementById('selectedPlan');

document.querySelectorAll('[data-plan]').forEach((button) => {
    button.addEventListener('click', () => {
        selectedPlan.value = button.dataset.plan;
        document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
        document.getElementById('clientName').focus({ preventScroll: true });
    });
});

planForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('clientName').value.trim();
    planMessage.textContent = `Gracias, ${name}. Tu interés en el plan ${selectedPlan.value} quedó registrado localmente.`;
});
