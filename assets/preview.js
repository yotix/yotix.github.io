/* Work list: a small preview of each project's figure follows the pointer on hover.
   Mouse and trackpad only; nothing loads until a row is hovered. */
(function () {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var rows = [].slice.call(document.querySelectorAll('.ledger-row'));
  if (!rows.length) return;
  var base = (document.currentScript && document.currentScript.src || '').replace(/assets\/preview\.js.*$/, '');
  var MAP = {   /* each project's island close-up */
    'inno2grid': 'assets/atlas/fly/close_inno2grid.webp',
    'ai-infrastructure': 'assets/atlas/fly/close_ai-infrastructure.webp',
    'beetsroots': 'assets/atlas/fly/close_beetsroots.webp',
    'cerebo': 'assets/atlas/fly/close_cerebo.webp',
    'partplay': 'assets/atlas/fly/close_partplay.webp',
    'swapp': 'assets/atlas/fly/close_swapp.webp',
    'complaint-tracking': 'assets/atlas/fly/close_complaint-tracking.webp',
    'independent': 'assets/atlas/fly/close_independent.webp',
    'concax': 'assets/atlas/fly/close_concax.webp',
    'yurii': 'assets/atlas/fly/close_yurii.webp',
    'search-box': 'assets/atlas/fly/close_search-box.webp',
    'business-case-modeler': 'assets/atlas/fly/close_independent.webp', 'design-automater': 'assets/atlas/fly/close_independent.webp'
  };
  var box = document.createElement('div'), img = new Image();
  box.className = 'peek'; box.setAttribute('aria-hidden', 'true'); img.alt = ''; img.decoding = 'async';
  box.appendChild(img); document.body.appendChild(box);
  var x = 0, y = 0, tx = 0, ty = 0, raf = 0, on = false;
  /* sit above the pointer so the hovered title stays readable; flip below near the top of the window */
  var aim = function (e) { tx = Math.min(e.clientX + 36, innerWidth - 356); ty = e.clientY - 262 < 76 ? e.clientY + 40 : e.clientY - 262; };
  var tick = function () {
    x += (tx - x) * .18; y += (ty - y) * .18;
    box.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    raf = (on || Math.abs(tx - x) + Math.abs(ty - y) > 1) ? requestAnimationFrame(tick) : 0;
  };
  rows.forEach(function (r) {
    var m = (r.getAttribute('href') || '').match(/work\/([^/]+)\/?$/);
    if (!m || !MAP[m[1]]) return;
    var src = base + MAP[m[1]];
    r.addEventListener('mouseenter', function (e) {
      if (img.getAttribute('src') !== src) img.src = src;
      aim(e); if (!on && !raf) { x = tx; y = ty; }
      on = true; box.classList.add('on'); if (!raf) raf = requestAnimationFrame(tick);
    });
    r.addEventListener('mousemove', function (e) { aim(e); if (!raf) raf = requestAnimationFrame(tick); });
    r.addEventListener('mouseleave', function () { on = false; box.classList.remove('on'); });
  });
  addEventListener('scroll', function () { if (on) { on = false; box.classList.remove('on'); } }, { passive: true });
})();
