/* ==========================================================================
   HOTSPOT ANCHOR: keeps the cream swatch on her cheek at every screen size
   ---------------------------------------------------------------------------
   Problem: the photo uses object-fit: cover, so the browser crops it
   differently on a wide monitor, a laptop and an iPad. A hotspot placed at a
   fixed "left: 58%; top: 30%" therefore drifts off the cheek.

   Fix: give the hotspot a point IN THE PHOTO (0–1 across, 0–1 down):
     <div class="cream-hotspot" data-anchor="0.618 0.443">
   This script works out where that point is drawn on screen (same maths the
   browser uses for object-fit: cover + object-position + the 1.08 zoom) and
   moves the hotspot there. It reruns when the window resizes.

   The photo it measures is the <img data-hotspot-photo> in the same section.
   ========================================================================== */
(function () {
  function place(hotspot) {
    const section = hotspot.closest('[data-hotspot-scope]') || hotspot.parentElement;
    const img = section.querySelector('[data-hotspot-photo]');
    if (!img || !img.naturalWidth || !img.offsetWidth) return;   // not loaded / not visible
    if (!hotspot.offsetParent) return;                           // hotspot hidden (phones)

    const [ax, ay] = hotspot.dataset.anchor.split(/\s+/).map(Number);
    const boxW = img.offsetWidth, boxH = img.offsetHeight;
    const natW = img.naturalWidth, natH = img.naturalHeight;

    // object-fit: cover → scale the photo until it covers the whole box
    const s = Math.max(boxW / natW, boxH / natH);
    const drawnW = natW * s, drawnH = natH * s;

    // object-position (e.g. "38% 50%") decides which part of the overflow is cut
    const pos = getComputedStyle(img).objectPosition.split(' ').map(parseFloat);
    const offX = (boxW - drawnW) * (pos[0] / 100);
    const offY = (boxH - drawnH) * ((pos[1] ?? 50) / 100);

    // the anchor point inside the box, before the CSS zoom
    let x = offX + ax * drawnW;
    let y = offY + ay * drawnH;

    // CSS transform: scale(k) around the centre pushes points away from it
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    const k = m.a || 1;
    x = boxW / 2 + (x - boxW / 2) * k;
    y = boxH / 2 + (y - boxH / 2) * k;

    // convert from the photo's box to the hotspot's positioning parent
    const parent = hotspot.offsetParent.getBoundingClientRect();
    // (getBoundingClientRect includes the zoom, so step back to the unzoomed box)
    const r = img.getBoundingClientRect();
    const boxLeft = r.left + (r.width - boxW) / 2;
    const boxTop  = r.top  + (r.height - boxH) / 2;
    hotspot.style.left = (boxLeft - parent.left + x - hotspot.offsetWidth / 2) + 'px';
    hotspot.style.top  = (boxTop  - parent.top  + y - hotspot.offsetHeight / 2) + 'px';
  }

  function placeAll() { document.querySelectorAll('.cream-hotspot[data-anchor]').forEach(place); }

  window.ciamorPlaceHotspots = placeAll;   // the preview switcher calls this after swapping layouts
  window.addEventListener('resize', placeAll);
  window.addEventListener('load', placeAll);
  document.querySelectorAll('[data-hotspot-photo]').forEach(function (img) {
    if (img.complete) placeAll(); else img.addEventListener('load', placeAll);
  });
})();
