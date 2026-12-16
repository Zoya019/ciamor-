/* ==========================================================================
   SHOP: wishlist hearts + "Add to bag"
   Prototype only: no real cart yet, so both just show a toast.
   [CLIENT/DEV] connect to the store (Shopify etc.) when it exists.
   ========================================================================== */
(function () {
  const shop = document.querySelector('.shop');
  if (!shop) return;
  const toast = window.ciamorToast || function () {};

  /* Wishlist: aria-pressed tells screen readers whether it's saved */
  shop.querySelectorAll('.pc__wish').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const on = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(on));
      toast(on ? 'Saved to your wishlist' : 'Removed from your wishlist');
    });
  });

  /* Add to bag: card buttons (.pc__add) and the feature's button (.js-add) */
  shop.querySelectorAll('.pc__add, .js-add').forEach(function (btn) {
    btn.addEventListener('click', function () {
      toast('Added to bag: ' + btn.dataset.name);
    });
  });
})();
