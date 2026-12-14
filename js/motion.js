/* ==========================================================================
   MOTION: scroll reveals, split headings, staggers, parallax
   ---------------------------------------------------------------------------
   How to use in HTML:
     data-reveal              fade + rise when it scrolls into view
     data-reveal="clip"       image curtain wipe (put on the wrapper of an <img>)
     data-split               heading reveals word by word
     data-stagger="80"        on a parent: its [data-reveal] children arrive 80ms apart
     data-parallax="0.12"     element drifts slower than the page (0.1–0.2 is subtle)

   Nothing here touches the scroll itself: no scroll-jacking, no smooth-scroll
   library. It only reacts to where things are.
   ========================================================================== */

(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 1. Split headings into words --------------------------------------
     "Your skin has a nature" → <span class="word"><span>Your</span></span> ...
     The original text goes in aria-label so screen readers read it normally. */
  document.querySelectorAll('[data-split]').forEach(function (el) {
    if (reduceMotion) return;
    el.setAttribute('aria-label', el.textContent.trim().replace(/\s+/g, ' '));
    let i = 0;
    // Walk child nodes so <em> and <br> inside headings survive
    function wrap(node) {
      Array.from(node.childNodes).forEach(function (child) {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const outer = document.createElement('span');
            outer.className = 'word';
            outer.setAttribute('aria-hidden', 'true');
            const inner = document.createElement('span');
            inner.textContent = part;
            inner.style.setProperty('--i', i++);
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') {
          wrap(child);
        }
      });
    }
    wrap(el);
  });

  /* ---- 2. Staggers: give each child its own delay ------------------------ */
  document.querySelectorAll('[data-stagger]').forEach(function (parent) {
    const step = parseInt(parent.dataset.stagger, 10) || 80;
    parent.querySelectorAll('[data-reveal]').forEach(function (child, n) {
      child.style.setProperty('--reveal-delay', (n * step) + 'ms');
    });
  });

  /* ---- 3. Reveal on scroll -------------------------------------------------
     IntersectionObserver tells us when an element enters the viewport,
     without listening to every scroll event. Each element animates once. */
  const targets = document.querySelectorAll('[data-reveal], [data-split]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    /* Some elements can't be watched directly, so we watch a stand-in instead:
       - cards inside a sideways carousel (.scroller): cards 5 and 6 are off to
         the right and would never "enter" the screen, so they'd stay invisible
         when you click Next. We watch the carousel and reveal all its cards.
       - clip reveals: clip-path: inset(100%) makes the element zero-size as far
         as the observer is concerned, so we watch its parent instead. */
    const groups = new Map();   // watched element → elements to reveal
    targets.forEach(function (el) {
      const scroller = el.closest('.scroller');
      const watch = scroller || (el.dataset.reveal === 'clip' ? el.parentElement : el);
      if (!groups.has(watch)) groups.set(watch, []);
      groups.get(watch).push(el);
    });
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          groups.get(entry.target).forEach(function (el) { el.classList.add('is-in'); });
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });   // trigger a bit before fully on screen
    groups.forEach(function (_, watch) { io.observe(watch); });
  }

  /* ---- 4. Parallax ---------------------------------------------------------
     Moves [data-parallax] elements by a fraction of how far their section is
     from the centre of the screen. requestAnimationFrame = at most once per
     frame, and only while the element is near the viewport. */
  const layers = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!reduceMotion && layers.length) {
    let ticking = false;
    function update() {
      const vh = window.innerHeight;
      layers.forEach(function (el) {
        const box = el.parentElement.getBoundingClientRect();
        if (box.bottom < -200 || box.top > vh + 200) return;     // off-screen: skip
        const speed = parseFloat(el.dataset.parallax) || 0.12;
        // The image is scaled to 112%, so it has 6% spare on each side.
        // Clamp the drift to that, otherwise an edge (a grey strip) shows.
        const limit = box.height * 0.055;
        const raw = (box.top + box.height / 2 - vh / 2) * -speed;
        const offset = Math.max(-limit, Math.min(limit, raw));
        el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0) scale(1.12)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });   // passive = we never block scrolling
    window.addEventListener('resize', update);
    update();
  }
})();


/* ==========================================================================
   TOAST: small "Added to bag" style message.  Usage: ciamorToast('Text')
   The element has aria-live so screen readers announce it too.
   ========================================================================== */
window.ciamorToast = (function () {
  let el, timer;
  return function (message) {
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    requestAnimationFrame(function () { el.classList.add('is-visible'); });
    clearTimeout(timer);
    timer = setTimeout(function () { el.classList.remove('is-visible'); }, 2600);
  };
})();
