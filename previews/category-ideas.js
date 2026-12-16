/* ==========================================================================
   PREVIEW: category ideas — switcher + idea C's floating photo
   ========================================================================== */
(function () {
  /* ---- Switcher: ?option=c opens on C ---- */
  const buttons = document.querySelectorAll('.option-switch button');
  function show(letter) {
    document.documentElement.dataset.option = letter;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.option === letter)));
    try { history.replaceState(null, '', location.pathname + '?option=' + letter); } catch (e) {}
  }
  buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.option)));
  show(new URLSearchParams(location.search).get('option') || 'a');

  /* ---- C: photo follows the cursor while a row is hovered ----
     The photo trails the cursor slightly (lerp) so it feels soft, not glued.
     requestAnimationFrame runs only while a row is hovered. */
  const float = document.querySelector('.c-float');
  const rows = document.querySelectorAll('.c-row');
  if (!float || !window.matchMedia('(hover: hover)').matches) return;
  const imgs = float.querySelectorAll('.c-float__img');
  let x = 0, y = 0, tx = 0, ty = 0, raf = null;

  function tick() {
    x += (tx - x) * 0.18;  y += (ty - y) * 0.18;     // ease towards the cursor
    float.style.left = x + 'px'; float.style.top = y + 'px';
    raf = requestAnimationFrame(tick);
  }
  rows.forEach(row => {
    row.addEventListener('mouseenter', e => {
      imgs.forEach(i => i.classList.toggle('is-on', i.dataset.img === row.dataset.img));
      if (!float.classList.contains('is-on')) { x = tx = e.clientX + 140; y = ty = e.clientY; }
      float.classList.add('is-on');
      if (!raf) raf = requestAnimationFrame(tick);
    });
    row.addEventListener('mousemove', e => { tx = e.clientX + 140; ty = e.clientY; });  // sit to the right of the cursor
  });
  document.querySelector('.c-list').addEventListener('mouseleave', () => {
    float.classList.remove('is-on');
    cancelAnimationFrame(raf); raf = null;
  });
})();
