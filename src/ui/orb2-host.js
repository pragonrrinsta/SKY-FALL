/* Runs Orb 2 on the home screen in place of the logo. Needs ui/orb3.js loaded first. */
(function () {
  var cv = document.getElementById("orb3");
  if (!cv || !window.ORB2) return;
  var ctx = cv.getContext("2d");
  var TAU = Math.PI * 2;
  var S = {
    q: "high", glow: 1, hs: 1.27, hr: 1.17, off: {}, cp: "", t: 0, tr: 1, lw: 1, lwo: 0.9,
    cm: { haze: [70, 120, 230] }   /* the demo's default look: lookCfg haze #4678d0, hr 117, hs 127, orbTune glow 1 */
  };
  /* the demo re-tints every colour of a part when a colour was picked for it (S.cm[part]); alpha is kept */
  var rgba = function (c, a) { var o = S.cm[S.cp]; if (o) c = o; return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var size = { w: 300, h: 300 };
  function measure() {
    var r = cv.getBoundingClientRect();
    var w = Math.max(160, Math.round(r.width || 300));
    size = { w: w, h: w };
    cv.width = Math.round(w * DPR);
    cv.height = Math.round(w * DPR);
  }
  measure();
  window.addEventListener("resize", measure);

  /* ---- the four double-line clusters, ported from the orb demo (same sizes, timings and easing) ----
     They sit on a bigger canvas behind the orb (twice the orb's box) so nothing is clipped. */
  var wrap = cv.parentNode;
  var fx = document.createElement("canvas");
  fx.id = "orb3fx"; fx.className = "orb-fx"; fx.setAttribute("aria-hidden", "true");
  wrap.insertBefore(fx, cv);
  var fctx = fx.getContext("2d");
  function measureFx() {
    var w = cv.getBoundingClientRect().width || size.w;
    fx.width = Math.round(w * 2 * DPR); fx.height = Math.round(w * 2 * DPR);
  }
  measureFx();
  window.addEventListener("resize", measureFx);
  var look = "hue-rotate(6deg) saturate(250%)";   /* demo orbTune: hue 6, saturation 250 */
  fx.style.filter = look; cv.style.filter = look;
  var CL_HOME = Math.PI / 4, CL_REST = 1.55, CL_EXP = 2.05, CL_EXP_T = 0.45, CL_RET_T = 0.55, CL_SEG = 0.95;
  var C = { clusA: 0, spin: null, spinQ: [], cpulse: null, cpq: 0, clv: 0, loading: false, loadNext: 0, loadI: 0, R: CL_REST, cvt: 0 };
  var sstep = function (x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  var ease = function (k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  function mkSeq(pat, t0) {
    var d = String(pat || "R").toUpperCase().replace(/[^RL]/g, "").split("").map(function (c) { return c === "R" ? 1 : -1; });
    if (!d.length) d = [1];
    return { dirs: d, sd: CL_SEG, dur: d.length * CL_SEG, t0: t0 };
  }
  function pulseTick(ms) {
    var c = C.cpulse;
    if (!c) { C.cpq = 0; return; }
    var p = (ms - c.t0) / (c.dur * 1000);
    if (p >= 1) { C.cpulse = null; C.cpq = 0; return; }
    C.cpq = p < 0 ? 0 : Math.pow(Math.sin(Math.PI * c.n * p), 2);
  }
  function clusterSpin(ms) {
    pulseTick(ms);
    var want = (C.spin || C.cpulse || C.loading || C.spinQ.length) ? 1 : 0, dtm = Math.min(0.1, Math.max(0, (ms - (C.cvt || ms)) / 1000));
    C.cvt = ms; C.clv += (want - C.clv) * (1 - Math.exp(-dtm * 8));
    if (!C.spin) {
      if (C.spinQ.length) C.spin = mkSeq(C.spinQ.shift(), ms + CL_EXP_T * 1000);
      else if (C.loading && ms >= C.loadNext) { C.loadI = (C.loadI + 1) % 2; C.spin = mkSeq(C.loadI ? "RRL" : "LLR", ms + CL_EXP_T * 1000); }
    }
    var q = C.spin;
    if (!q) { C.clusA = 0; C.R = CL_REST; return; }
    var el = (ms - q.t0) / 1000, k = el / q.dur;
    if (el >= q.dur + CL_RET_T) { C.clusA = 0; C.R = CL_REST; C.spin = null; C.loadNext = ms + 250; return; }
    var kk = Math.max(0, Math.min(1, k));
    var i = Math.min(q.dirs.length - 1, Math.max(0, Math.floor(el / q.sd))), done = 0;
    for (var j = 0; j < i; j++) done += q.dirs[j];
    C.clusA = (kk >= 1 || el < 0) ? 0 : (done + q.dirs[i] * ease(Math.max(0, Math.min(1, (el - i * q.sd) / q.sd)))) * TAU;
    var f = el < 0 ? sstep(1 + el / CL_EXP_T) : el <= q.dur ? 1 : 1 - sstep((el - q.dur) / CL_RET_T);
    C.R = CL_REST + (CL_EXP - CL_REST) * f;
  }
  function drawClusters(c2, cx, cy, R, e) {
    e = Math.max(e, 0.6, 0.6 * C.clv);   /* the demo's resting presence is 0.6 */
    var sq = C.cpq, pitch = R * 0.078, h = R * 0.0625;
    c2.save(); c2.lineCap = "butt"; c2.lineWidth = 1.1 * 0.9;
    for (var k = 0; k < 4; k++) {
      var a = CL_HOME + C.clusA + k * TAU / 4, rr = R * C.R * (1 + 0.12 * sq);
      c2.save(); c2.translate(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); c2.rotate(a + Math.PI / 2);
      c2.strokeStyle = "rgba(235,242,255," + Math.min(1, 0.9 * Math.min(1, e * 2.2)) + ")";
      for (var i = 0; i < 2; i++) { var x = (i - 0.5) * pitch; c2.beginPath(); c2.moveTo(x, -h); c2.lineTo(x, h); c2.stroke(); }
      c2.restore();
    }
    c2.restore();
  }
  /* ---- the demo's default structures (its saved orbRings), single ticks and dots ---- */
  var MK = [[0, 2.2], [0, -2.2], [2.2, 0], [-2.2, 0]];
  var DOTS = [[1.95, 225], [1.95, 317], [1.86, 136], [1.85, 45]];
  var LRs = { from: 0, to: 0, t0: 0, dur: 1, next: 0 };
  function lineRotNow(now) {
    var k = Math.max(0, Math.min(1, (now - LRs.t0) / (LRs.dur * 1000)));
    return (LRs.from + (LRs.to - LRs.from) * (k * k * (3 - 2 * k))) * Math.PI / 180;
  }
  function lineRot() {
    var now = performance.now();
    if (!LRs.next) LRs.next = now + 1500 + Math.random() * 2500;
    if (now >= LRs.next && now >= LRs.t0 + LRs.dur * 1000) {
      if (Math.random() < 0.64) { LRs.next = now + 1500 + Math.random() * 3500; return lineRotNow(now); }
      var ANG = [45, 90, 180, 360], step = ANG[Math.floor(Math.random() * 4)];
      if (Math.random() < 0.04) { var pool = ANG.slice().sort(function () { return Math.random() - 0.5; }); step = pool.slice(0, 2 + Math.floor(Math.random() * 2)).reduce(function (a, b) { return a + b; }, 0); }
      if ((LRs.to + step) % 90 !== 0 && Math.random() < 0.99) step += 45;
      LRs.from = LRs.to; LRs.to = LRs.from + step; LRs.t0 = now; LRs.dur = (0.7 + Math.min(step, 540) / 360 * 1.3) / 0.8;
      LRs.next = now + LRs.dur * 1000 + 1500 + Math.random() * 3500;
    }
    return lineRotNow(now);
  }
  function drawMarks(c2, cx, cy, R, e) {
    var al = Math.max(0, Math.min(1, e)), m = 1.6 + 0.6 * sstep(e / 0.6), rk = m / 2.2;
    if (al < 0.01) return;
    c2.save(); c2.strokeStyle = "rgba(235,242,255," + 0.95 * al + ")"; c2.lineWidth = 1.3 * S.lw; c2.lineCap = "butt";
    var t = R * 0.17, th = lineRot();
    for (var i = 0; i < 4; i++) {
      var q = MK[i], k = S.tr * rk, px = cx + q[0] * R * k, py = cy + q[1] * R * k;
      c2.save(); c2.translate(cx, cy); c2.rotate(th); c2.translate(-cx, -cy); c2.beginPath();
      if (q[0] === 0) { c2.moveTo(px, py - t / 2); c2.lineTo(px, py + t / 2); } else { c2.moveTo(px - t / 2, py); c2.lineTo(px + t / 2, py); }
      c2.stroke(); c2.restore();
    }
    c2.restore();
  }
  function drawDots(c2, cx, cy, R) {
    c2.save(); c2.fillStyle = "#ffffff"; c2.globalAlpha = 0.9;
    for (var i = 0; i < DOTS.length; i++) {
      var a = DOTS[i][1] * Math.PI / 180, dr = DOTS[i][0];
      c2.beginPath(); c2.arc(cx + Math.cos(a) * R * dr, cy + Math.sin(a) * R * dr, Math.max(0.9, R * 0.022), 0, TAU); c2.fill();
    }
    c2.restore();
  }
  var DEF_RINGS = [{"type": "ticks", "len": 60, "dur": 1.5, "mir": false, "n": 36, "size": 2, "w": 0.3, "dist": 1.42, "anim": "none", "anims": [], "speed": 60, "accel": 120, "alt": false, "altSec": 20}, {"type": "haze", "len": 134, "dur": 1.5, "mir": false, "n": 1, "size": 60, "w": 6, "dist": 1.72, "anim": "left", "anims": ["left"], "speed": 60, "accel": 120, "sx": 1.02, "sy": 1.05, "col": [5, 41, 77], "lock": false, "alt": false, "altSec": 20}, {"type": "circle", "len": 60, "dur": 1.5, "mir": false, "n": 15, "size": 20, "w": 1.2, "dist": 1.07, "anim": "right", "anims": ["right"], "speed": 60, "accel": 120, "col": [49, 46, 255]}, {"type": "circle", "len": 60, "dur": 1.5, "mir": false, "n": 15, "size": 20, "w": 1.2, "dist": 1.07, "anim": "right", "anims": ["right"], "speed": 60, "accel": 120, "col": [0, 0, 0]}, {"type": "circle", "len": 60, "dur": 1.5, "mir": false, "n": 1, "size": 11, "w": 1.1, "dist": 1.07, "anim": "right", "anims": ["right"], "speed": 60, "accel": 120, "col": [0, 229, 255], "lock": true, "alt": false, "altSec": 20}, {"type": "ticks", "len": 45, "dur": 1.5, "mir": false, "n": 4, "size": 8, "w": 0.3, "dist": 1.44, "anim": "left", "anims": ["left"], "speed": 0, "accel": 195, "col": [255, 255, 255], "lock": false, "alt": true, "altSec": 15}, {"type": "ticks", "len": 45, "dur": 0.6, "mir": false, "n": 4, "size": 2, "w": 1, "dist": 1.42, "anim": "left", "anims": ["left"], "speed": 48, "accel": 335, "col": [45, 150, 255], "lock": false, "alt": true, "altSec": 10}, {"type": "circle", "len": 134, "dur": 1.5, "mir": false, "n": 1, "size": 60, "w": 6, "dist": 1.05, "anim": "left", "anims": ["left"], "speed": 60, "accel": 120, "col": [32, 35, 39], "lock": false, "alt": false, "altSec": 20}, {"type": "circle", "len": 60, "dur": 1.5, "mir": false, "n": 15, "size": 60, "w": 6, "dist": 1.05, "anim": "right", "anims": ["right"], "speed": 60, "accel": 120, "col": [0, 229, 255], "lock": false, "alt": false, "altSec": 20}, {"type": "circle", "len": 60, "dur": 1.5, "mir": false, "n": 15, "size": 60, "w": 3.1, "dist": 1.1, "anim": "right", "anims": ["right"], "speed": 60, "accel": 120, "col": [43, 43, 43], "lock": false, "alt": false, "altSec": 20}, {"type": "haze", "len": 60, "dur": 1.5, "mir": false, "n": 120, "size": 51, "w": 3.8, "dist": 1.2, "anim": "right", "anims": ["right"], "speed": 60, "accel": 120, "col": [3, 0, 64], "lock": false, "alt": false, "altSec": 20, "rep": 0}, {"type": "haze", "len": 60, "dur": 1.5, "mir": false, "n": 24, "size": 58, "w": 1.5, "dist": 1.23, "anim": "right", "anims": ["right"], "speed": 60, "accel": 120, "lock": false, "alt": false, "altSec": 20, "rep": 0}, {"type": "haze", "len": 60, "dur": 1.5, "mir": false, "n": 24, "size": 58, "w": 1.5, "dist": 1.16, "anim": "right", "anims": ["right"], "speed": 60, "accel": 120, "col": [0, 0, 28], "lock": false, "alt": false, "altSec": 20, "rep": 0}, {"type": "haze", "len": 60, "dur": 1.5, "mir": false, "n": 24, "size": 60, "w": 2.2, "dist": 1.05, "anim": "right", "anims": ["right"], "speed": 60, "accel": 120, "lock": false, "alt": false, "altSec": 20, "rep": 0}, {"type": "haze", "len": 60, "dur": 1.5, "mir": false, "n": 120, "size": 20, "w": 6, "dist": 1.05, "anim": "right", "anims": ["right"], "speed": 345, "accel": 120, "lock": true, "alt": false, "altSec": 20, "rep": 0}];
  var RINGS = DEF_RINGS.map(function (o) {
    return Object.assign({ type: "ticks", n: 24, size: 10, w: 1.5, dist: 2.1, anim: "right", speed: 60, accel: 120, len: 60, dur: 1.5, mir: false }, o, { vel: 0, ang: 0, ph: 0, t0: performance.now() });
  });
  function drawRings(c2, cx, cy, R, dt) {
    var now = performance.now(), rg = function (c, a) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
    for (var gi = 0; gi < RINGS.length; gi++) {
      var g = RINGS[gi];
      if (g.hidden) continue;
      var ty = g.type || "ticks";
      if (ty === "glow") continue;   /* not used by the demo's default set */
      var ov = (g.col || g.lock) ? (g.col || [225, 238, 255]) : null;   /* picked colour re-tints the whole structure, alpha is kept */
      if (g.alt) {
        var dur = function () { return now + (g.altSec || 20) * 1000 * (0.6 + Math.random() * 0.8); };
        var setDir = function (d) { g.anims = (g.anims || (g.anim && g.anim !== "none" ? [g.anim] : [])).filter(function (x) { return x !== "left" && x !== "right"; }).concat(d); g.anim = d; };
        if (!g.altNext) { g.altPh = 0; setDir("left"); g.altNext = dur(); }
        if (now >= g.altNext) {
          g.altPh = (g.altPh + 1) % 4;
          if (g.altPh % 2) g.altNext = now + 1500 + Math.random() * 3000;
          else { setDir(g.altPh === 0 ? "left" : "right"); g.vel = 0; g.altNext = dur(); }
        }
        g.av = (g.av === undefined ? 1 : g.av); g.av += ((g.altPh % 2 ? 0 : 1) - g.av) * (1 - Math.exp(-dt / 0.3));
      } else { g.altNext = 0; g.av = 1; }
      var A = g.anims || (g.anim && g.anim !== "none" ? [g.anim] : []), has = function (k) { return A.indexOf(k) > -1; };
      var sL = has("left"), sR = has("right"), radial = has("contract") || has("expand") || has("pulse"), cont = sL || sR || radial;
      var tv = !cont ? 0 : (sL && !sR ? -g.speed : g.speed), dv = tv - g.vel, st = g.accel * dt;
      g.vel += Math.abs(dv) <= st ? dv : Math.sign(dv) * st;
      var rad = g.dist, al = g.alt ? g.av : 1, wm = 1, off = 0;
      if (sL !== sR) g.ang += g.vel * dt;
      else if (sL && sR) { g.sw = (g.sw || 0) + Math.abs(g.vel) / 60 * dt; off += 45 * Math.sin(g.sw); }
      if (radial) {
        g.ph = (g.ph + Math.abs(g.vel) / 180 * dt) % 1; var p = g.ph;
        if (has("contract")) rad *= 1 - 0.3 * p;
        if (has("expand")) rad *= 1 + 0.3 * p;
        if (has("contract") || has("expand")) al *= 1 - p * p;
        if (has("pulse")) rad *= 1 + 0.12 * Math.sin(p * TAU);
      }
      c2.save(); c2.strokeStyle = rg(ov || [225, 238, 255], 0.9 * al); c2.lineCap = "butt"; c2.lineWidth = g.w * wm;
      c2.translate(cx, cy); c2.scale(g.sx || 1, g.sy || 1); c2.translate(-cx, -cy);
      var r0 = R * rad, h = R * g.size / 200, a0 = (g.ang + off) * Math.PI / 180, len = (g.len || 60) * Math.PI / 180, nn = Math.max(1, g.n | 0);
      var one = function () {
        if (ty === "circle") { c2.beginPath(); c2.arc(cx, cy, r0, 0, TAU); c2.stroke(); }
        else if (ty === "double") { c2.beginPath(); c2.arc(cx, cy, Math.max(1, r0 - h), 0, TAU); c2.stroke(); c2.beginPath(); c2.arc(cx, cy, r0 + h, 0, TAU); c2.stroke(); }
        else if (ty === "arc") { c2.lineCap = "round"; for (var i = 0; i < nn; i++) { var a = a0 + i / nn * TAU; c2.beginPath(); c2.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c2.arc(cx, cy, r0, a, a + len); c2.stroke(); } }
        else if (ty === "haze") {
          var hc = ov || [120, 185, 255], ri = Math.max(0, r0 - h * 2), ro = r0 + h * 2, gr = c2.createRadialGradient(cx, cy, ri, cx, cy, ro);
          gr.addColorStop(0, rg(hc, 0)); gr.addColorStop(0.5, rg(hc, Math.min(1, 0.35 * al * S.glow))); gr.addColorStop(1, rg(hc, 0));
          c2.fillStyle = gr; c2.beginPath(); c2.arc(cx, cy, ro, 0, TAU); c2.fill();
        } else if (ty === "ticks") {
          c2.beginPath();
          for (var j = 0; j < nn; j++) { var b = a0 + j / nn * TAU, cc = Math.cos(b), sn = Math.sin(b); c2.moveTo(cx + cc * (r0 - h), cy + sn * (r0 - h)); c2.lineTo(cx + cc * (r0 + h), cy + sn * (r0 + h)); }
          c2.stroke();
        }
      };
      one();
      if (g.mir && (ty === "ticks" || ty === "arc")) { c2.save(); c2.translate(2 * cx, 0); c2.scale(-1, 1); one(); c2.restore(); }
      c2.restore();
    }
  }
  /* the app's own status line drives them, the way the demo's orb.loading() / orb.pulse() do */
  window.ORB2FX = {
    pulse: function (n, dur) { C.cpulse = { t0: performance.now(), n: Math.max(1, n | 0), dur: dur || 1.2 }; },
    loading: function (on) { C.loading = !!on; if (on) C.loadNext = 0; },
    spin: function (pat) { C.spinQ.push(pat || "R"); }
  };
  var listening = false;
  var stEl = document.getElementById("state");
  if (stEl && window.MutationObserver) {
    var lastTxt = "";
    new MutationObserver(function () {
      var t = stEl.textContent || "";
      if (t === lastTxt) return; lastTxt = t;
      var working = /^Working/.test(t), wasWorking = C.loading;
      listening = /^Listening/.test(t);
      window.ORB2FX.loading(working);
      if (wasWorking && !working) window.ORB2FX.pulse(2, 1.4);
      else if (listening) window.ORB2FX.pulse(1, 0.9);
    }).observe(stEl, { childList: true, characterData: true, subtree: true });
  }

  /* interaction: drag to rotate (Orb 2's own grab / rotate / release), hover brightens it */
  var hover = 0, energy = 0.35, drag = null;
  cv.style.touchAction = "none";
  cv.style.cursor = "grab";
  cv.addEventListener("pointerenter", function () { hover = 1; });
  cv.addEventListener("pointerleave", function () { hover = 0; });
  cv.addEventListener("pointerdown", function (ev) {
    drag = { x: ev.clientX, y: ev.clientY, t: performance.now(), x0: ev.clientX, y0: ev.clientY, t0: performance.now() };
    cv.setPointerCapture(ev.pointerId);
    cv.style.cursor = "grabbing";
    if (window.ORB2 && window.ORB2.grab) window.ORB2.grab();
  });
  cv.addEventListener("pointermove", function (ev) {
    if (!drag) return;
    var now = performance.now();
    var dx = ev.clientX - drag.x, dy = ev.clientY - drag.y, dts = (now - drag.t) / 1000;
    drag.x = ev.clientX; drag.y = ev.clientY; drag.t = now;
    if (window.ORB2 && window.ORB2.rotate) window.ORB2.rotate(dx, dy, dts);
  });
  function endDrag(ev) {
    if (!drag) return;
    /* a short press with almost no movement is a tap on the orb: it opens the ring menu */
    var tap = ev && ev.type === "pointerup" && Math.hypot(ev.clientX - drag.x0, ev.clientY - drag.y0) < 6 && performance.now() - drag.t0 < 500;
    drag = null;
    if (tap) cv.dispatchEvent(new CustomEvent("orbtap", { bubbles: true }));
    cv.style.cursor = "grab";
    if (window.ORB2 && window.ORB2.release) window.ORB2.release();
  }
  cv.addEventListener("pointerup", endDrag);
  cv.addEventListener("pointercancel", endDrag);
  var t0 = performance.now(), last = t0;
  function frame(now) {
    var t = (now - t0) / 1000, dt = (now - last) / 1000;
    last = now;
    var w = size.w, h = size.h;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, w, h);
    S.t = t;
    var target = drag ? 0.75 : hover ? 0.3 : listening ? 0.5 : 0.05;   /* demo: idle 0.05, listening 0.5 */
    energy += (target - energy) * Math.min(1, dt * 4);
    var g = {
      ctx: ctx, cx: w / 2, cy: h / 2, R: w * 0.36,
      e: energy, l: drag ? 0.7 : 0,
      t: t, dt: dt, ms: now, DPR: DPR, TAU: TAU, rgba: rgba, S: S,
      taperArc: null, part: function (n) { S.cp = n; }
    };
    try {
      clusterSpin(now);
      var fw = fx.width / DPR;
      fctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      fctx.clearRect(0, 0, fw, fw);
      var ep = Math.max(energy, 0.6, 0.6 * C.clv);   /* demo: presence 0.6 keeps the ticks, dots and clusters up at rest */
      drawMarks(fctx, fw / 2, fw / 2, g.R, ep);
      drawDots(fctx, fw / 2, fw / 2, g.R);
      drawClusters(fctx, fw / 2, fw / 2, g.R, ep);
      drawRings(fctx, fw / 2, fw / 2, g.R, Math.min(dt, 0.1));
      window.ORB2.draw(g);
    }
    catch (er) { console.warn("[orb3]", er); return; }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
