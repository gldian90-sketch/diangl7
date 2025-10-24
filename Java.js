const toggleBtn = document.getElementById('toggleTheme');
const body = document.body;

toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark');

  if (body.classList.contains('dark')) {
    toggleBtn.textContent = 'Cambiar a tema claro';
  } else {
    toggleBtn.textContent = 'Cambiar a tema oscuro';
  }
});

// Formulario con alerta simulada
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (name && email && message) {
    alert(`Gracias por contactarnos, ${name}.\nHemos recibido tu mensaje.`);
    form.reset();
  } else {
    alert('Por favor, completa todos los campos.');
  }
});

