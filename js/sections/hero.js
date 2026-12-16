/* ==========================================================================
   HERO: cream hotspot open / close
   - Tap (phones) or click / Enter / Space (keyboard) toggles it.
   - Tap anywhere else or press Escape to close.
   - aria-expanded tells screen readers whether the benefits are showing.
   - After the first open, .was-opened hides the "Tap the cream" hint for good.
   Mouse users also get it on hover (pure CSS, see hero.css).
   ========================================================================== */
(function () {
  const hotspot = document.querySelector('.cream-hotspot');
  if (!hotspot) return;
  const button = hotspot.querySelector('.cream-hotspot__trigger');
  const hero = hotspot.closest('.hero');

  function setOpen(open) {
    hotspot.classList.toggle('is-open', open);
    // Lets the hero hide its copy on phones while the benefits list is showing
    if (hero) hero.classList.toggle('hotspot-open', open);
    button.setAttribute('aria-expanded', String(open));
    if (open) hotspot.classList.add('was-opened');
  }

  button.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!hotspot.classList.contains('is-open'));
  });
  document.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && hotspot.classList.contains('is-open')) { setOpen(false); button.focus(); }
  });
  // Mouse users: once they've hovered it, they know; retire the hint
  hotspot.addEventListener('mouseenter', function () { hotspot.classList.add('was-opened'); });
})();
