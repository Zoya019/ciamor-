/* ==========================================================================
   TRUST STRIP PREVIEW: switcher + small behaviours for the 4 options
   ?option=b in the URL opens straight on option B.
   ========================================================================== */
(function () {
  const root = document.documentElement;
  const buttons = document.querySelectorAll('.option-switch button');

  function show(letter) {
    root.dataset.option = letter;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.option === letter)); });
    // full path: the page has <base href="../">, so a bare '?option=' would point at the homepage
    try { history.replaceState(null, '', location.pathname + '?option=' + letter); } catch (e) {}
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.option); }); });
  show(new URLSearchParams(location.search).get('option') || 'a');

  /* Option C: pause / play */
  const c = document.querySelector('.trust-c');
  const toggle = c.querySelector('.trust-c__toggle');
  toggle.addEventListener('click', function () {
    const paused = c.classList.toggle('is-paused');
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.querySelector('.visually-hidden').textContent = paused ? 'Play scrolling text' : 'Pause scrolling text';
  });

  /* Option D: count the figures up once, when they first appear.
     Screen readers get the final number from the start (aria-label). */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const figures = document.querySelectorAll('[data-count]');
  if (reduce || !('IntersectionObserver' in window)) return;
  figures.forEach(function (el) { el.firstChild.textContent = '0'; });
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      const el = entry.target;
      const end = parseFloat(el.dataset.count);
      const decimals = (el.dataset.count.split('.')[1] || '').length;
      const start = performance.now();
      const dur = 1400;
      (function tick(now) {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);            // ease-out: fast, then settles
        el.firstChild.textContent = (end * eased).toFixed(decimals);
        if (t < 1) requestAnimationFrame(tick);
      })(start);
    });
  }, { threshold: 0.6 });
  figures.forEach(function (el) { io.observe(el); });
})();
