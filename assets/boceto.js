// Menú hamburguesa del celular (común a todas las pantallas del boceto)
(function () {
  var boton = document.querySelector('.hamburguesa');
  var menu = document.getElementById('menu-principal');
  if (!boton || !menu) return;
  var texto = boton.querySelector('.hamburguesa-texto');
  var icono = boton.querySelector('path');
  boton.addEventListener('click', function () {
    var abierto = menu.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    if (texto) texto.textContent = abierto ? 'Cerrar' : 'Menú';
    if (icono) icono.setAttribute('d', abierto ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16');
  });
})();

// Botones de opción: marca uno como elegido dentro de su grupo
function marcarElegido(grupo, elegido, claseActiva) {
  grupo.querySelectorAll('button').forEach(function (b) {
    var activo = b === elegido;
    b.setAttribute('aria-pressed', activo ? 'true' : 'false');
    b.classList.toggle(claseActiva || 'activo', activo);
  });
}
