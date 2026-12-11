// Menú desplegable accesible (Cabezas). Se carga con defer (Aguirre).
const btn = document.querySelector('.btn-menu');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  btn.setAttribute('aria-expanded', String(abierto));
  btn.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});
// Cierra el menú al elegir una opción en el teléfono
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') { menu.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); }
});
