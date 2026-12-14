/* Cursor reticle — Anchor's signature, oxide edition.
   Fine pointers and motion-safe only; everything else keeps the native cursor. */
(function () {
  if (matchMedia("(pointer: coarse)").matches) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var wrap = document.createElement("div");
  wrap.className = "reticle";
  wrap.setAttribute("aria-hidden", "true");
  wrap.innerHTML = '<span class="ret-ring"></span><span class="ret-dot"></span>';
  document.body.appendChild(wrap);
  document.body.classList.add("reticle-on");
  var ring = wrap.children[0], dot = wrap.children[1];
  var mx = -100, my = -100, rx = -100, ry = -100, on = false;
  addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY;
    if (!on) { on = true; rx = mx; ry = my; wrap.classList.add("on"); }
    var t = e.target;
    wrap.classList.toggle("hot", !!(t && t.closest && t.closest("a, button, [data-go], .ledger-row, .rail button")));
  }, { passive: true });
  addEventListener("pointerdown", function () { wrap.classList.add("down"); }, { passive: true });
  addEventListener("pointerup", function () { wrap.classList.remove("down"); }, { passive: true });
  document.addEventListener("mouseleave", function () { on = false; wrap.classList.remove("on"); });
  (function loop() {
    if (on) {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      ring.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)";
    }
    requestAnimationFrame(loop);
  })();
})();
