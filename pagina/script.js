// Esperar a que el DOM cargue por completo
document.addEventListener('DOMContentLoaded', () => {
  
  // --- Lógica del Modo Oscuro ---
  const btnTema = document.getElementById('btn-tema');
  const body = document.body;

  btnTema.addEventListener('click', () => {
    body.classList.toggle('modo-oscuro');
    
    // Actualizar el texto del botón según el estado
    if (body.classList.contains('modo-oscuro')) {
      btnTema.textContent = 'Cambiar a Modo Claro';
    } else {
      btnTema.textContent = 'Cambiar a Modo Oscuro';
    }
  });

  // --- Lógica del Contador ---
  const valorContador = document.getElementById('valor-contador');
  const btnSumar = document.getElementById('btn-sumar');
  const btnRestar = document.getElementById('btn-restar');
  const btnReiniciar = document.getElementById('btn-reiniciar');

  let cuenta = 0;

  function actualizarPantalla() {
    valorContador.textContent = cuenta;
  }

  btnSumar.addEventListener('click', () => {
    cuenta++;
    actualizarPantalla();
  });

  btnRestar.addEventListener('click', () => {
    cuenta--;
    actualizarPantalla();
  });

  btnReiniciar.addEventListener('click', () => {
    cuenta = 0;
    actualizarPantalla();
  });

});