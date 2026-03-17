// ── Canvas Particle System ──

function initParticles() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }

  const ctx = canvas.getContext('2d');
  const PARTICLE_COUNT = 80;
  const CONNECT_DIST = 120;
  let particles = [];
  let animId;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(); }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.radius = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(124,58,237,${this.alpha})`;
      ctx.fill();
    }
  }

  function init() {
    particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
  }

  function connect() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECT_DIST) {
          const alpha = (1 - dist / CONNECT_DIST) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124,58,237,${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    connect();
    animId = requestAnimationFrame(loop);
  }

  resize();
  init();
  loop();

  window.addEventListener('resize', () => {
    cancelAnimationFrame(animId);
    resize();
    init();
    loop();
  });
}

// ── Rotating Phrases ──

const PHRASES = [
  'Tenha um site que trabalha por você 24 horas por dia.',
  'Seu concorrente já tem site. E você?',
  'Sites pensados para transformar visitas em contatos.',
  'Cuidamos do seu site para você focar no seu negócio.',
];

function initRotatingPhrases() {
  const el = document.getElementById('rotating-phrase');
  if (!el) return;

  let index = 0;
  el.textContent = PHRASES[0];

  function rotateTo(next) {
    el.classList.add('exit');
    setTimeout(() => {
      el.textContent = PHRASES[next];
      el.classList.remove('exit');
      el.classList.add('enter');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.classList.remove('enter');
        });
      });
    }, 420);
  }

  setInterval(() => {
    index = (index + 1) % PHRASES.length;
    rotateTo(index);
  }, 4000);
}
