// ─── HAMBURGER MENU ───
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav');

if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    nav.classList.toggle('open');
  });

  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      nav.classList.remove('open');
    });
  });

  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
      hamburger.classList.remove('open');
      nav.classList.remove('open');
    }
  });
}

// ─── ACTIVE NAV LINK ───
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// ─── QUOTE CALCULATOR ───
const calcPlatser = document.getElementById('calc-platser');
const calcTyp = document.getElementById('calc-typ');
const calcResultBox = document.getElementById('calc-result');
const calcWarning = document.getElementById('calc-warning');
const calcPlatserTotal = document.getElementById('calc-platser-total');
const calcTransport = document.getElementById('calc-transport');
const calcSubtotal = document.getElementById('calc-subtotal');
const calcTotal = document.getElementById('calc-total');

const TRANSPORT = 1800;
const MIN_ORDER = 2500;

function updateCalc() {
  if (!calcPlatser || !calcTyp || !calcResultBox) return;

  const platser = parseInt(calcPlatser.value) || 0;
  const pris = parseInt(calcTyp.value) || 130;

  const platserTotal = platser * pris;
  const subtotal = platserTotal + TRANSPORT;
  const warning = subtotal < MIN_ORDER && platser > 0;

  if (calcPlatserTotal) calcPlatserTotal.textContent = formatSEK(platserTotal);
  if (calcTransport) calcTransport.textContent = formatSEK(TRANSPORT);
  if (calcSubtotal) calcSubtotal.textContent = formatSEK(subtotal);
  if (calcTotal) calcTotal.textContent = formatSEK(subtotal);

  if (calcWarning) calcWarning.classList.toggle('visible', warning);
  if (calcResultBox) calcResultBox.style.display = platser > 0 ? 'block' : 'none';
}

function formatSEK(n) {
  return n.toLocaleString('sv-SE') + ' kr';
}

if (calcPlatser) calcPlatser.addEventListener('input', updateCalc);
if (calcTyp) calcTyp.addEventListener('change', updateCalc);

// ─── FORM SUCCESS MESSAGE ───
const form = document.querySelector('.contact-form');
if (form) {
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('success') === 'true') {
    const msg = document.createElement('div');
    msg.style.cssText = 'background:#d1fae5;border:1px solid #10b981;color:#065f46;padding:1rem 1.25rem;border-radius:8px;margin-bottom:1.5rem;font-weight:500;';
    msg.textContent = 'Tack för ditt meddelande! Vi återkommer inom 24 timmar.';
    form.prepend(msg);
  }
}

// ─── SMOOTH SCROLL FOR ANCHOR LINKS ───
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
