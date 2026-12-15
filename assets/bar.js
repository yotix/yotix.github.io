/* Phone menu: name on the left; sound (atlas only) and a menu button on the right.
   The menu opens the nav as a list under the bar, with "Open to conversations" at the end. */
(function () {
  var bar = document.querySelector(".bar");
  if (!bar) return;
  var nav = bar.querySelector(".bar-nav");
  if (!nav) return;
  var end = bar.querySelector(".bar-end");
  if (!end) {
    end = document.createElement("div"); end.className = "bar-end";
    var st = bar.querySelector(".status"); if (st) end.appendChild(st);
    bar.appendChild(end);
  }
  var st2 = end.querySelector(".status");
  if (st2 && !nav.querySelector(".nav-status")) {
    var c = st2.cloneNode(true); c.className = "nav-status"; c.removeAttribute("aria-label");
    nav.appendChild(c);
  }
  if (!nav.id) nav.id = "site-nav";
  var b = document.createElement("button");
  b.className = "burger"; b.type = "button";
  b.setAttribute("aria-label", "Menu"); b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", nav.id);
  b.innerHTML = "<span></span><span></span>";
  end.appendChild(b);
  function set(o) {
    bar.classList.toggle("open", o);
    b.setAttribute("aria-expanded", String(o));
    b.setAttribute("aria-label", o ? "Close menu" : "Menu");
  }
  b.addEventListener("click", function () { set(!bar.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  matchMedia("(min-width: 861px)").addEventListener("change", function (e) { if (e.matches) set(false); });
})();
