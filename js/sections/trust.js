/* ==========================================================================
   TRUST BAR: pause / play button for the marquee
   ========================================================================== */
(function () {
  const bar = document.querySelector('.trust');
  if (!bar) return;
  const btn = bar.querySelector('.trust__toggle');
  const label = btn.querySelector('.visually-hidden');

  btn.addEventListener('click', function () {
    const paused = bar.classList.toggle('is-paused');
    btn.setAttribute('aria-pressed', String(paused));
    label.textContent = paused ? 'Play scrolling text' : 'Pause scrolling text';
  });
})();
