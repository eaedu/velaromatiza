const btnTema = document.getElementById('btn-tema');
const btnCompartir = document.getElementById('btn-compartir');
const mensajeEstado = document.getElementById('mensaje-estado');

// Cambiar entre modo claro y oscuro
btnTema.addEventListener('click', () => {
  document.body.classList.toggle('oscuro');
  const esOscuro = document.body.classList.contains('oscuro');
  btnTema.textContent = esOscuro ? 'Modo Claro' : 'Modo Oscuro';
});

// Copiar el enlace de la página al portapapeles
btnCompartir.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    mensajeEstado.textContent = '¡Enlace copiado al portapapeles!';
    setTimeout(() => {
      mensajeEstado.textContent = '';
    }, 2500);
  } catch (err) {
    mensajeEstado.textContent = 'Copia el enlace desde la barra superior.';
  }
});