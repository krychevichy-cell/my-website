// =========================================================
// Скрипти сайту
// =========================================================

// 1. Поточний рік у підвалі — оновлюється автоматично
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Мобільне меню: кнопка ☰ відкриває і закриває список посилань
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Після натискання на пункт меню — закриваємо його
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});
