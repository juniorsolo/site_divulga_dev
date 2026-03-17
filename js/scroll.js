// ── Scroll-triggered animations ──

function initScrollAnimations() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if (!revealEls.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));

  // Process connector line
  const connector = document.querySelector('.process-connector');
  if (connector) {
    const lineObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) connector.classList.add('visible');
      });
    }, { threshold: 0.3 });
    lineObserver.observe(connector);
  }
}
