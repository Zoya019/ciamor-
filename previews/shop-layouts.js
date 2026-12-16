/* ==========================================================================
   PREVIEW: shop layouts — switcher, B's concern filter, C's dosha tabs,
   wishlist + add-to-bag toasts. Prototype only, no real cart.
   ========================================================================== */
(function () {
  /* ---- Option switcher: ?option=b opens on B ---- */
  const switchBtns = document.querySelectorAll('.option-switch button');
  function show(letter) {
    document.documentElement.dataset.option = letter;
    switchBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.option === letter)));
    try { history.replaceState(null, '', location.pathname + '?option=' + letter); } catch (e) {}
  }
  switchBtns.forEach(b => b.addEventListener('click', () => show(b.dataset.option)));
  show(new URLSearchParams(location.search).get('option') || 'a');

  /* ---- B: concern chips filter the grid in place ----
     Chips are toggle buttons (aria-pressed); the status line is aria-live so
     screen readers hear "Showing 2 products for Dry & tight". */
  const chips = document.querySelectorAll('.b-chip');
  const cards = document.querySelectorAll('.b-grid .pc');
  const status = document.querySelector('.b-status');
  chips.forEach(chip => chip.addEventListener('click', function () {
    const f = chip.dataset.filter;
    chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
    let n = 0;
    cards.forEach(card => {
      const match = f === 'all' || card.dataset.concern.split(' ').includes(f);
      card.hidden = !match;
      if (match) n++;
    });
    const label = chip.childNodes[0].textContent.trim();
    status.textContent = f === 'all' ? 'Showing all bestsellers' : 'Showing ' + n + ' products for ' + label;
  }));

  /* ---- C: Vata / Pitta / Kapha tabs (arrow keys move between them) ---- */
  const segs = Array.from(document.querySelectorAll('.c-seg'));
  function pick(seg, focus) {
    segs.forEach(s => {
      const on = s === seg;
      s.setAttribute('aria-selected', String(on));
      s.tabIndex = on ? 0 : -1;
    });
    document.querySelectorAll('.c-panel').forEach(p => { p.hidden = p.dataset.dosha !== seg.dataset.dosha; });
    if (focus) seg.focus();
  }
  segs.forEach((seg, i) => {
    seg.addEventListener('click', () => pick(seg));
    seg.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); pick(segs[(i + d + segs.length) % segs.length], true); }
    });
  });
  if (segs[0]) pick(segs[0]);

  /* ---- Wishlist + add to bag (toasts only) ---- */
  const toast = window.ciamorToast || function () {};
  document.querySelectorAll('.pc__wish').forEach(btn => btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(on));
    toast(on ? 'Saved to your wishlist' : 'Removed from your wishlist');
  }));
  document.querySelectorAll('.pc__add, .js-add').forEach(btn => btn.addEventListener('click', () => toast('Added to bag: ' + btn.dataset.name)));
})();
