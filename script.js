const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const modal = document.getElementById("contactModal");
const serviceSelect = document.getElementById("serviceSelect");
const formMessage = document.getElementById("formMessage");

function openModal(service = "") {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (service) serviceSelect.value = service;
  setTimeout(() => document.querySelector("input[name='name']").focus(), 100);
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  formMessage.textContent = "";
}

document.getElementById("openContact").addEventListener("click", () => openModal());
document.querySelectorAll(".service-link").forEach((button) => {
  button.addEventListener("click", () => openModal(button.dataset.service));
});
document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "¡Gracias! Hemos recibido tu solicitud.";
  event.target.reset();
});
