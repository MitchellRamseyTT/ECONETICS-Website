function toggleMenu() {
  const n = document.getElementById('links');
  const b = document.querySelector('.menu');

  if (!n || !b) return;

  n.classList.toggle('open');
  b.setAttribute('aria-expanded', n.classList.contains('open'));
}

function closeMenu() {
  const n = document.getElementById('links');
  const b = document.querySelector('.menu');

  if (n) n.classList.remove('open');
  if (b) b.setAttribute('aria-expanded', 'false');
}

const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}
