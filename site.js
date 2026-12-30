'use strict';

const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigatie');

function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
}

menu.addEventListener('click', () => {
  const opening = menu.getAttribute('aria-expanded') === 'false';
  setMenu(opening);
  if (opening) navigation.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!navigation.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});
window.matchMedia('(min-width:961px)').addEventListener('change', () => setMenu(false));

document.querySelectorAll('[data-popup]').forEach(button => {
  const panel = document.getElementById(button.dataset.popup);
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-controls',panel.id);
  button.addEventListener('click', () => {
    panel.showModal();
    panel.scrollTop = 0;
  });
});
document.querySelectorAll('dialog').forEach(panel => {
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel.open) {
      event.preventDefault();
      panel.close();
    }
  });
  panel.querySelectorAll('[data-close],a[href^="#"]').forEach(button => {
    button.addEventListener('click', () => panel.close());
  });
  panel.addEventListener('click', event => {
    if (event.target !== panel) return;
    const rect = panel.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
  });
});

// Aangekondigde praktijksluiting. De kalenderdatum is altijd die van Nederland.
const dag = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date());
if (dag >= '2026-12-24' && dag <= '2027-01-03') {
  document.querySelectorAll('.sluiting,.vakantie').forEach(info => info.hidden = false);
}
const fotos = [...document.querySelectorAll('.reeks img')];
let index = 0;
function toonFoto(stap) {
  index = (index + stap + fotos.length) % fotos.length;
  fotos.forEach((foto,i) => foto.hidden = i !== index);
  document.querySelector('#fotos figcaption span').textContent =
    (index + 1) + ' / ' + fotos.length + '   ' + fotos[index].alt;
}
document.querySelectorAll('[data-foto]').forEach(button => {
  button.addEventListener('click', () => toonFoto(Number(button.dataset.foto)));
});
document.getElementById('fotos').addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') toonFoto(-1);
  if (event.key === 'ArrowRight') toonFoto(1);
});
