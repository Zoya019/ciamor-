/* ==========================================================================
   CAROUSEL: adds arrow buttons + dots to any native .scroller
   ---------------------------------------------------------------------------
   HTML:
     <div data-carousel>
       <button data-carousel-prev>…</button> <button data-carousel-next>…</button>
       <ul class="scroller" data-carousel-track> <li>card</li> … </ul>
       <div class="carousel-dots" data-carousel-dots></div>
     </div>
   The track scrolls natively (swipe, trackpad, shift+wheel, keyboard).
   Buttons just call scrollBy(), so there's no fake transform to fall out of sync.
   ========================================================================== */

(function () {
  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    const track = root.querySelector('[data-carousel-track]');
    const prev  = root.querySelector('[data-carousel-prev]');
    const next  = root.querySelector('[data-carousel-next]');
    const dotsWrap = root.querySelector('[data-carousel-dots]');
    if (!track) return;

    // One "step" = one card plus the gap between cards
    function step() {
      const card = track.children[0];
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return card ? card.getBoundingClientRect().width + gap : track.clientWidth;
    }
    function maxScroll() { return track.scrollWidth - track.clientWidth; }

    // Dots = number of distinct positions the track can rest at
    let dots = [];
    function buildDots() {
      if (!dotsWrap) return;
      const count = Math.max(1, Math.round(maxScroll() / step()) + 1);
      if (count === dots.length) return;
      dotsWrap.innerHTML = '';
      dots = [];
      for (let i = 0; i < count; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Go to slide ' + (i + 1) + ' of ' + count);
        b.addEventListener('click', function () { track.scrollTo({ left: i * step() }); });
        dotsWrap.appendChild(b);
        dots.push(b);
      }
      dotsWrap.hidden = count < 2;
    }

    function update() {
      const x = track.scrollLeft;
      if (prev) prev.disabled = x <= 2;
      if (next) next.disabled = x >= maxScroll() - 2;
      const active = Math.round(x / step());
      dots.forEach(function (d, i) { d.setAttribute('aria-current', i === active ? 'true' : 'false'); });
    }

    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -step() }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: step() }); });
    track.addEventListener('scroll', function () { requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', function () { buildDots(); update(); });

    // Re-measure when the carousel becomes visible (e.g. its tab is opened)
    if ('ResizeObserver' in window) new ResizeObserver(function () { buildDots(); update(); }).observe(track);

    buildDots();
    update();
  });
})();
