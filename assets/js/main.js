const mobileToggle = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('#main-navigation');

if (mobileToggle && nav) {
  mobileToggle.setAttribute('aria-expanded', 'false');
  mobileToggle.addEventListener('click', () => {
    nav.classList.toggle('mobile-menu');
    nav.classList.toggle('open');
    const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', String(!expanded));
  });
}

const yearEl = document.querySelector('[data-current-year]');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const form = document.querySelector('form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Отправка...';
    }
    setTimeout(() => {
      form.reset();
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = 'Отправить заявку';
      }
      alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
    }, 800);
  });
}
