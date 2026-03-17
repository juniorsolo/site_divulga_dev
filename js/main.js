// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initParticles();
  initRotatingPhrases();
  initScrollAnimations();
  initForm();
  initTestimonialDots();
  initModal();
  setYear();
});

// ── Footer year ──
function setYear() {
  const el = document.getElementById('ano');
  if (el) el.textContent = new Date().getFullYear();
}

// ── Form validation ──
function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (validateForm(form)) showToast();
  });

  // Live validation
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) validateField(field);
    });
  });
}

function validateField(field) {
  const errEl = field.parentElement.querySelector('.form-error-msg');
  let valid = true;
  let msg = '';

  if (field.hasAttribute('required') && !field.value.trim()) {
    valid = false;
    msg = 'Este campo é obrigatório.';
  } else if (field.type === 'email' && field.value.trim()) {
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(field.value.trim())) {
      valid = false;
      msg = 'Insira um e-mail válido.';
    }
  } else if (field.type === 'tel' && field.value.trim()) {
    const telRe = /^[\d\s\-()+]{8,}$/;
    if (!telRe.test(field.value.trim())) {
      valid = false;
      msg = 'Insira um telefone válido.';
    }
  }

  field.classList.toggle('error', !valid);
  if (errEl) {
    errEl.textContent = msg;
    errEl.classList.toggle('show', !valid);
  }
  return valid;
}

function validateForm(form) {
  const fields = form.querySelectorAll('input, select, textarea');
  let allValid = true;
  fields.forEach(f => { if (!validateField(f)) allValid = false; });
  return allValid;
}

function showToast() {
  const toast = document.getElementById('form-toast');
  if (!toast) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ── Testimonial dots ──
function initTestimonialDots() {
  const track = document.querySelector('.testimonials-track-wrapper');
  const dots = document.querySelectorAll('.testimonials-dot');
  const cards = document.querySelectorAll('.testimonial-card');
  if (!track || !dots.length) return;

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      const card = cards[i];
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    });
  });

  track.addEventListener('scroll', () => {
    const scrollLeft = track.scrollLeft;
    const cardWidth = cards[0] ? cards[0].offsetWidth + 24 : 1;
    const activeIndex = Math.round(scrollLeft / cardWidth);
    dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIndex));
  }, { passive: true });
}

// ── Welcome modal ──
function initModal() {
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close');
  const primaryBtn = document.getElementById('modal-primary-btn');
  if (!overlay) return;

  // Check if shown today
  const lastShown = localStorage.getItem('modalShown');
  const oneDay = 24 * 60 * 60 * 1000;
  if (lastShown && Date.now() - parseInt(lastShown) < oneDay) return;

  // Open after 800ms
  setTimeout(() => openModal(), 800);

  function openModal() {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.add('closing');
    setTimeout(() => {
      overlay.classList.remove('open', 'closing');
      document.body.style.overflow = '';
      localStorage.setItem('modalShown', Date.now().toString());
    }, 360);
  }

  closeBtn && closeBtn.addEventListener('click', closeModal);

  // Click outside box
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  // Primary button: scroll to #contato and close
  primaryBtn && primaryBtn.addEventListener('click', () => {
    closeModal();
    setTimeout(() => {
      const contato = document.getElementById('contato');
      if (contato) contato.scrollIntoView({ behavior: 'smooth' });
    }, 380);
  });

  // Esc key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
  });
}
