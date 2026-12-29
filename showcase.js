(() => {
  const items = [...document.querySelectorAll('.q-reveal')];
  document.querySelectorAll('.q-candles').forEach(group => [...group.children].forEach((el,i) => el.style.setProperty('--index', i)));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('q-visible');
      observer.unobserve(entry.target);
    }
  }), {threshold: 0.06});
  items.forEach(el => observer.observe(el));
  document.documentElement.classList.add('q-ready');
})();
