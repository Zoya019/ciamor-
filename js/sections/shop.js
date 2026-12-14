/* ==========================================================================
   SHOP: tabs, wishlist hearts, quick "Add to bag"
   ========================================================================== */
(function () {

  /* ---- Tabs ---------------------------------------------------------------
     Standard accessible tabs: click or Left/Right/Home/End to move.
     Only the selected tab is in the Tab order (tabindex 0), as screen-reader
     users expect. */
  const tabs = Array.from(document.querySelectorAll('.shop [role="tab"]'));

  function select(tab, focus) {
    tabs.forEach(function (t) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft')  next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End')  next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next, true); }
    });
  });

  /* ---- Wishlist hearts ---- */
  document.querySelectorAll('.product-card__wish').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const on = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(on));
      window.ciamorToast(on ? 'Saved to your wishlist' : 'Removed from your wishlist');
    });
  });

  /* ---- Quick add ----------------------------------------------------------
     Prototype only: no real cart yet. [CLIENT/DEV] connect to the store. */
  document.querySelectorAll('.product-card__quick').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.closest('.product-card').querySelector('.product-card__name').textContent.trim();
      const sub = form.querySelector('input[value="subscribe"]').checked;
      window.ciamorToast('Added to bag: ' + name + (sub ? ' (subscribe & save 15%)' : ''));
    });
  });
})();
