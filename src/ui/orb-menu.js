/* Ring menu. Tapping the orb opens a ring of 12 segments around it; this replaces the old sidebar.
   The header ring button opens the same ring on the other pages (the orb only lives on Home). */
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var orb = document.getElementById("orb3");
  var opener = document.getElementById("ringOpen");

  function click(sel) {
    var el = document.querySelector(sel);
    if (el && !el.disabled) el.click();
  }
  function go(id) {
    if (typeof tab === "function") tab(id);
  }
  function say(msg) {
    if (typeof toast === "function") toast(msg);
  }

  /* only what the app really has (the old sidebar pages), clockwise from 12 o'clock */
  var ITEMS = [
    { label: "HOME", run: function () { go("home"); var p = document.getElementById("prompt"); if (p) p.focus(); } },
    { label: "VOICE", run: function () { go("voice"); } },
    { label: "CONNECTIONS", run: function () { go("models"); } },
    { label: "ACTIVITY", run: function () { go("history"); } },
  ];
  var STEP = 360 / ITEMS.length;

  /* geometry in SVG units (the whole ring is 440 x 440) */
  var C = 220, R_IN = 120, R_OUT = 212, GAP = 4, PAD = 2.5;
  function pt(r, deg) {
    var a = (deg * Math.PI) / 180;
    return [C + r * Math.cos(a), C + r * Math.sin(a)];
  }
  function segment(a0, a1) {
    var ri = R_IN + PAD, ro = R_OUT - PAD;
    var da0 = a0 + GAP / 2 + (PAD / ri) * (180 / Math.PI);
    var da1 = a1 - GAP / 2 - (PAD / ri) * (180 / Math.PI);
    var oa0 = a0 + GAP / 2 + (PAD / ro) * (180 / Math.PI);
    var oa1 = a1 - GAP / 2 - (PAD / ro) * (180 / Math.PI);
    var p1 = pt(ro, oa0), p2 = pt(ro, oa1), p3 = pt(ri, da1), p4 = pt(ri, da0);
    return "M" + p1 + "A" + ro + " " + ro + " 0 0 1 " + p2 + "L" + p3 + "A" + ri + " " + ri + " 0 0 0 " + p4 + "Z";
  }
  function el(name, attrs, text) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }

  var root = document.createElement("div");
  root.id = "ringMenu";
  root.hidden = true;
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-label", "Menu");
  var svg = el("svg", { viewBox: "0 0 " + 2 * C + " " + 2 * C, class: "ring-svg" });
  var segs = [];
  ITEMS.forEach(function (it, i) {
    var mid = -90 + i * STEP;
    var g = el("g", { class: "ring-seg", role: "button", tabindex: "0", "aria-label": it.label.toLowerCase() });
    g.appendChild(el("path", { d: segment(mid - STEP / 2, mid + STEP / 2), class: "ring-shape" }));
    var m = pt((R_IN + R_OUT) / 2, mid);
    /* the small target mark above each label */
    g.appendChild(el("circle", { cx: m[0], cy: m[1] - 11, r: 3.6, class: "ring-mark" }));
    g.appendChild(el("circle", { cx: m[0], cy: m[1] - 11, r: 0.9, class: "ring-dot" }));
    g.appendChild(el("text", { x: m[0], y: m[1] + 8, class: "ring-label" }, it.label));
    var fire = function () {
      close();
      it.run();
    };
    g.addEventListener("click", function (e) {
      e.stopPropagation();
      fire();
    });
    g.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fire();
      }
    });
    svg.appendChild(g);
    segs.push(g);
  });
  root.appendChild(svg);
  var closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "ring-close";
  closeBtn.setAttribute("aria-label", "Close menu");
  closeBtn.title = "Close (Esc)";
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    close();
  });
  root.appendChild(closeBtn);
  document.body.appendChild(root);

  var isOpen = false, hideTimer;
  function place() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var home = document.getElementById("home");
    var cx = vw / 2, cy = vh / 2, w = 0;
    if (orb && home && !home.hidden) {
      var r = orb.getBoundingClientRect();
      if (r.width > 0) {
        cx = r.left + r.width / 2;
        cy = r.top + r.height / 2;
        w = r.width;
      }
    }
    /* big enough to clear the orb, small enough to stay inside the window */
    var s = Math.max(1, (w * 0.55) / R_IN);
    var fit = (Math.min(vw, vh) - 16) / (2 * R_OUT);
    s = Math.max(0.5, Math.min(s, fit));
    var half = R_OUT * s;
    cx = Math.min(Math.max(cx, half + 8), vw - half - 8);
    cy = Math.min(Math.max(cy, half + 8), vh - half - 8);
    var size = 2 * C * s;
    svg.style.width = size + "px";
    svg.style.height = size + "px";
    svg.style.left = cx - size / 2 + "px";
    svg.style.top = cy - size / 2 + "px";
    root.style.setProperty("--cx", cx + "px");
    root.style.setProperty("--cy", cy + "px");
    root.style.setProperty("--hole", R_IN * s * 0.92 + "px");
  }
  function open() {
    if (isOpen) return;
    isOpen = true;
    clearTimeout(hideTimer);
    place();
    root.hidden = false;
    void root.offsetWidth;
    root.classList.add("on");
    if (opener) opener.setAttribute("aria-expanded", "true");
    if (segs[0]) segs[0].focus({ preventScroll: true });
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove("on");
    if (opener) opener.setAttribute("aria-expanded", "false");
    hideTimer = setTimeout(function () {
      root.hidden = true;
    }, 220);
  }
  function toggle() {
    isOpen ? close() : open();
  }
  root.addEventListener("click", close);
  window.addEventListener("resize", function () {
    if (isOpen) place();
  });
  /* Esc closes the ring first; it must not also stop a running task */
  window.addEventListener(
    "keydown",
    function (e) {
      if (isOpen && e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        close();
      }
    },
    true
  );
  if (orb) orb.addEventListener("orbtap", toggle);
  if (opener) opener.addEventListener("click", toggle);
  window.CRYOPOD_RING = { open: open, close: close, toggle: toggle };
})();
