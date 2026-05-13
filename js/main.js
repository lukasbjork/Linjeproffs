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
const calcWarning = document.getElementById('calc-warning');
const calcPlatserTotal = document.getElementById('calc-platser-total');
const calcTransport = document.getElementById('calc-transport');
const calcTotal = document.getElementById('calc-total');
const calcBreakdown = document.getElementById('calc-breakdown');
const calcPrompt = document.getElementById('calc-prompt');

const TRANSPORT = 1800;
const MIN_ORDER = 2500;

function updateCalc() {
  if (!calcPlatser || !calcTyp) return;

  const platser = parseInt(calcPlatser.value) || 0;
  const pris = parseInt(calcTyp.value) || 130;
  const platserTotal = platser * pris;
  const subtotal = platserTotal + TRANSPORT;

  if (platser > 0) {
    if (calcTotal) calcTotal.textContent = formatSEK(subtotal);
    if (calcPlatserTotal) calcPlatserTotal.textContent = formatSEK(platserTotal);
    if (calcTransport) calcTransport.textContent = formatSEK(TRANSPORT);
    if (calcBreakdown) calcBreakdown.style.display = 'block';
    if (calcPrompt) calcPrompt.style.display = 'none';
    if (calcWarning) calcWarning.classList.toggle('visible', subtotal < MIN_ORDER);
  } else {
    if (calcTotal) calcTotal.textContent = '— kr';
    if (calcBreakdown) calcBreakdown.style.display = 'none';
    if (calcPrompt) calcPrompt.style.display = 'block';
    if (calcWarning) calcWarning.classList.remove('visible');
  }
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
