// =============================================
// AIMPROZANT — Interactions
// =============================================

// Mobile menu
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu.setAttribute('aria-hidden', String(isOpen));
  mobileMenu.classList.toggle('open', !isOpen);
});

// Close mobile menu on nav link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenu.classList.remove('open');
  });
});

// Contact form — simple validation + feedback
const form = document.querySelector('.contact-form');
const statusEl = document.getElementById('form-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.querySelector('#name').value.trim();
  const email = form.querySelector('#email').value.trim();
  const business = form.querySelector('#business').value;

  if (!name || !email || !business) {
    statusEl.textContent = 'Please fill in your name, email, and business type.';
    statusEl.style.color = '#c97a7a';
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    statusEl.textContent = 'Please enter a valid email address.';
    statusEl.style.color = '#c97a7a';
    return;
  }

  // Simulate send
  const btn = form.querySelector('.btn-submit');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    statusEl.textContent = 'Message sent. We\'ll be in touch shortly.';
    statusEl.style.color = 'var(--accent)';
    form.reset();
    btn.textContent = 'Send message';
    btn.disabled = false;
  }, 1200);
});
