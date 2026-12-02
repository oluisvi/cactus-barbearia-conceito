const nav = document.querySelector('#main-nav');
const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  menuToggle.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
  nav.classList.toggle('is-open', !open);
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const units = {
  jatiuca: {
    label: 'UNIDADE 01 · JATIÚCA',
    title: 'Cactu’s Jatiúca',
    address: 'Av. Jatiúca, 1522\nMaceió · AL',
    route: 'https://www.google.com/maps/search/?api=1&query=Barbearia+Cactu%27s+Av.+Jati%C3%BAca+1522+Macei%C3%B3',
  },
  serraria: {
    label: 'UNIDADE 02 · SERRARIA',
    title: 'Cactu’s Serraria',
    address: 'Av. Menino Marcelo, 3299\nSerraria · Maceió · AL',
    route: 'https://www.google.com/maps/search/?api=1&query=Barbearia+Cactu%27s+Av.+Menino+Marcelo+3299+Serraria+Macei%C3%B3',
  },
};
document.querySelectorAll('[data-unit]').forEach((button) => button.addEventListener('click', () => {
  const unit = units[button.dataset.unit];
  if (!unit) return;
  document.querySelectorAll('[data-unit]').forEach((item) => {
    const active = item === button;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  document.querySelector('#unit-label').textContent = unit.label;
  document.querySelector('#unit-title').textContent = unit.title;
  document.querySelector('#unit-address').innerHTML = unit.address.replace('\n', '<br>');
  document.querySelector('#route-link').href = unit.route;
}));
