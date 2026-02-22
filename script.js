// Einfaches Formular-Feedback
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  formMessage.textContent = 'Vielen Dank! Deine Nachricht wurde gesendet.';
  formMessage.style.color = 'green';
  form.reset();
});