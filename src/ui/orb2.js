/* Orb 2 (golden data sphere) lifted from the orb demo. Exposes window.ORB2 with draw(g). */
(function () {
  var ORB2 = (function () {
    const rng = (s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(20261105);
    const rr = (a, b) => a + rng() * (b - a), sgn = () => rng() < 0.5 ? -1 : 1, PI = Math.PI;
    const pcls = (lo) => { const k = rng(); return k < 0.34 ? lo : k < 0.7 ? lo + 1 : k < 0.93 ? Math.min(3, lo + 2) : 3; };
    /* angular density: gaps in the outer band, like the reference */
    const dens = a => 0.5 + 0.5 * Math.sin(2 * a + 0.7) * Math.sin(3 * a - 0.4) + 0.25 * Math.sin(5 * a + 2);
    function mkLayer(sp, ph) { return { s: [], c: [], f: [], p: [], n: 0, sp, ph, fin() { this.n = this.c.length; this.s = Float32Array.from(this.s); this.f = Float32Array.from(this.f); this.p = Float32Array.from(this.p); return this; } }; }
    const seg = (L, x1, y1, x2, y2, c) => { L.s.push(x1, y1, x2, y2); L.c.push(c); L.f.push(0.5 + rng() * 5); L.p.push(rng() * 100); };
    function maze(L, count, r0, r1, sMin, sMax, nMin, nMax, bias, gaps, lo) {
      for (let i = 0; i < count; i++) {
        const r = r0 + (r1 - r0) * Math.pow(rng(), bias), a = rng() * PI * 2;
        if (gaps && rng() > dens(a)) { i--; continue; }
        let x = Math.cos(a) * r, y = Math.sin(a) * r, h = rng() < 0.5;
        const n = nMin + ((rng() * (nMax - nMin)) | 0), s0 = rr(sMin, sMax), c = pcls(lo);
        for (let k = 0; k < n; k++) {
          const l = s0 * (0.5 + rng() * 1.5) * sgn(); let nx = x, ny = y; if (h) nx += l; else ny += l;
          const rad = Math.hypot(nx, ny); if (rad > r1 + 0.04 || rad < r0 - 0.08) break;
          seg(L, x, y, nx, ny, c); x = nx; y = ny; h = !h; if (rng() < 0.1) h = !h;
        }
      }
    }
    function ringDashes(L, rad, jit, dMin, dMax, gMin, gMax, c, a0, a1) {
      let an = a0; while (an < a1) { const da = rr(dMin, dMax), end = Math.min(a1, an + da); let pa = an, pr = rad * (1 + (rng() - 0.5) * jit);
        for (let a = an + 0.06; a < end + 0.06; a += 0.06) { const aa = Math.min(a, end), rv = rad * (1 + (rng() - 0.5) * jit); seg(L, Math.cos(pa) * pr, Math.sin(pa) * pr, Math.cos(aa) * rv, Math.sin(aa) * rv, c); pa = aa; pr = rv; }
        an = end + rr(gMin, gMax); }
    }
    const LAY = [];
    const outer = mkLayer(0.035, 0.3); maze(outer, 480, 0.62, 1.0, 0.012, 0.05, 4, 14, 0.7, true, 0);
    for (const rd of [0.965, 1.0, 1.035]) ringDashes(outer, rd, 0.012, 0.15, 0.9, 0.04, 0.35, rng() < 0.5 ? 1 : 2, 0, PI * 2);
    for (const sd of [0, 1]) { let pa = 3.4, pr = 1.0; for (let a = 3.5; a <= 5.3; a += 0.05) { const rv = 1.0 + 0.16 * (a - 3.4) / 1.9 + sd * 0.012; seg(outer, Math.cos(pa) * pr, Math.sin(pa) * pr, Math.cos(a) * rv, Math.sin(a) * rv, 2); pa = a; pr = rv; } }
    LAY.push(outer.fin());
    /* outer ")" crescent hugging the right edge: thick in the middle, tapering to the top-right and bottom-right */
    const cres = mkLayer(0.16, 0);
    const inCr = (x, y) => { const an = Math.atan2(y, x), rd = Math.hypot(x, y); return Math.abs(an) < 1.2 && rd > 0.985 && rd < 1.0 + 0.17 * Math.cos(an * PI / 2.4); };
    for (let i = 0; i < 260; i++) {
      const an = (rng() * 2 - 1) * 1.15, rd = 1.0 + rng() * 0.16 * Math.cos(an * PI / 2.4), c = pcls(0);
      let x = Math.cos(an) * rd, y = Math.sin(an) * rd, h = rng() < 0.5; const n = 4 + ((rng() * 12) | 0), s0 = rr(0.01, 0.04);
      if (!inCr(x, y)) continue;
      for (let k = 0; k < n; k++) { const l = s0 * (0.5 + rng() * 1.5) * sgn(); let nx = x, ny = y; if (h) nx += l; else ny += l; if (!inCr(nx, ny)) break; seg(cres, x, y, nx, ny, c); x = nx; y = ny; h = !h; if (rng() < 0.1) h = !h; }
    }
    [1.02, 1.055, 1.09, 1.125, 1.155].forEach((rd, i) => ringDashes(cres, rd, 0.008, 0.2, 1.0, 0.03, 0.2, i < 2 ? 2 : 1, -1.15 + i * 0.17, 1.15 - i * 0.17));
    LAY.push(cres.fin());
    const mid = mkLayer(-0.05, 1.2); maze(mid, 150, 0.45, 0.75, 0.01, 0.035, 3, 8, 1, false, 0); LAY.push(mid.fin());
    /* core sphere (wire globe: dashed latitudes + meridians + surface dashes) and 3D orbit rings */
    const SPH = [], hsh = (q, p) => { const h = Math.sin(q * 12.9898 + p * 78.233) * 43758.5453; return h - Math.floor(h); };
    const sphSeg = (a, b, c) => SPH.push(a[0], a[1], a[2], b[0], b[1], b[2], c, 0.5 + rng() * 5, rng() * 100);
    for (let i = 1; i <= 8; i++) {
      const lat = -PI / 2 + PI * i / 9, rc = Math.cos(lat), y = Math.sin(lat); let an = rng() * 6.283; const end = an + 6.283;
      while (an < end) { const da = rr(0.5, 2.2), e2 = Math.min(end, an + da); let pa = an;
        for (let a = an + 0.15; a < e2 + 0.15; a += 0.15) { const aa = Math.min(a, e2); sphSeg([Math.cos(pa) * rc, y, Math.sin(pa) * rc], [Math.cos(aa) * rc, y, Math.sin(aa) * rc], 1 + (rng() < 0.4 ? 1 : 0)); pa = aa; }
        an = e2 + rr(0.05, 0.3); }
    }
    for (let m = 0; m < 14; m++) {
      const lo = m / 14 * PI * 2; let la = -PI / 2;
      while (la < PI / 2) { const dl = rr(0.3, 1.2), e2 = Math.min(PI / 2, la + dl); let pl = la;
        for (let l2 = la + 0.15; l2 < e2 + 0.15; l2 += 0.15) { const ll = Math.min(l2, e2); sphSeg([Math.cos(pl) * Math.cos(lo), Math.sin(pl), Math.cos(pl) * Math.sin(lo)], [Math.cos(ll) * Math.cos(lo), Math.sin(ll), Math.cos(ll) * Math.sin(lo)], 1 + (rng() < 0.4 ? 1 : 0)); pl = ll; }
        la = e2 + rr(0.05, 0.25); }
    }
    for (let i = 0; i < 160; i++) {
      const z = rr(-1, 1), an = rng() * 6.283, q = Math.sqrt(1 - z * z), p = [q * Math.cos(an), z, q * Math.sin(an)], d = [rr(-1, 1), rr(-1, 1), rr(-1, 1)];
      const tg = [p[1] * d[2] - p[2] * d[1], p[2] * d[0] - p[0] * d[2], p[0] * d[1] - p[1] * d[0]], tm = Math.hypot(tg[0], tg[1], tg[2]) || 1, L = rr(0.04, 0.14) / tm;
      const e2 = [p[0] + tg[0] * L, p[1] + tg[1] * L, p[2] + tg[2] * L], em = Math.hypot(e2[0], e2[1], e2[2]); sphSeg(p, [e2[0] / em, e2[1] / em, e2[2] / em], 2 + (rng() < 0.3 ? 1 : 0));
    }
    const SPHN = SPH.length / 9;
    const ORBR = Array.from({ length: 10 }, (_, i) => { const u = i / 9, dashes = []; let an = rng() * 6.283; const end = an + 6.283;
      while (an < end) { const da = rr(0.4, 2.2); dashes.push([an, Math.min(end, an + da)]); an += da + rr(0.08, 0.45); }
      return { r: 0.3 + 0.5 * u + rr(-0.02, 0.02), th: rr(0.25, 1.35), ps0: rr(0, 6.283), pr: sgn() * rr(0.08, 0.3), sp: sgn() * rr(0.3, 0.9) / (0.6 + u), dashes, c: i % 3 === 0 ? 3 : i % 3 === 1 ? 2 : 1, bead: i % 2 === 0, w: 0.8 + rng() * 0.5 }; });
    /* rings orbiting the PRAGON word in 3D (they turn about the word's own horizontal axis, so each one passes in front of the text, then behind it) */
    const LR = [[0.98, 0.5], [0.88, 0.38], [0.78, 0.3], [0.68, 0.22]].map((q, i) => { const dashes = []; let an = rng() * 6.283; const end = an + 6.283;
      while (an < end) { const da = rr(0.6, 2.6); dashes.push([an, Math.min(end, an + da)]); an += da + rr(0.06, 0.35); }
      return { a: q[0], b: q[1], ph: rr(0, 6.283), sp: (i % 2 ? -1 : 1) * rr(0.35, 0.75), rz: rr(-0.3, 0.3), as: (i % 2 ? 1 : -1) * rr(0.3, 0.7), dashes, c: i < 2 ? 3 : 2 }; });
    const LF = [[], [], [], []], CF = [[], [], [], []], LBE = [];
    /* long shallow arcs + straight cracks */
    const CRK = [
      { cx: -0.02, cy: -0.02, a0: 0.96, wob: 0.1, ws: 0.23, back: 0.55, len: 0.65, sp: 0.011, w: 2.2, al: 1.0, ph: 0.4 },
      { cx: 0.62, cy: 0.1, a0: -0.16, wob: 0.12, ws: 0.31, back: 0.05, len: 0.38, sp: 0.01, w: 1.5, al: 0.85, ph: 2.1 },
      { cx: -0.1, cy: 0.12, a0: 2.4, wob: 0.15, ws: 0.17, back: 0.35, len: 0.5, sp: 0.008, w: 1.3, al: 0.6, ph: 4.0 }];
    const B = [[], [], [], []], AL = [0.28, 0.45, 0.65, 0.85], DEFCL = [[205, 115, 55], [240, 155, 85], [255, 190, 125], [255, 228, 190]];
    /* per-part colours from the Colour tab (o2maze / o2ring / o2cres / o2core): the picked colour is the mid tone, with a darker and two lighter tones derived from it */
    const mixc = (a, b, k) => [(a[0] + (b[0] - a[0]) * k) | 0, (a[1] + (b[1] - a[1]) * k) | 0, (a[2] + (b[2] - a[2]) * k) | 0];
    const pal = o => o ? [mixc(o, [0, 0, 0], 0.45), o, mixc(o, [255, 255, 255], 0.35), mixc(o, [255, 255, 255], 0.75)] : DEFCL;
    let CL = DEFCL;
    const rgb = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
    const st = { k: 0, AF: [], V: [1,0,0,0,1,0,0,0,1], vx: 0, vy: 0, hold: 0, lm: 0, Rp: 100, sc: { cres: 1, orbr: 1, lr: 1, af: 1, ell: 1 } };
    /* drag-to-rotate: V is a 3x3 view rotation applied to every part of the orb; a drag of (dx,dy) px turns the near side of the orb towards the drag (trackball, any direction) */
    const rot = (dx, dy) => { const L = Math.hypot(dx, dy); if (L < 1e-6) return; const a = L * 1.35 / (st.Rp || 100), kx = -dy / L, ky = dx / L, c = Math.cos(a), s = Math.sin(a), t = 1 - c,
      M = [c + kx * kx * t, kx * ky * t, ky * s, kx * ky * t, c + ky * ky * t, -kx * s, -ky * s, kx * s, c], V = st.V, o = new Array(9);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = M[i * 3] * V[j] + M[i * 3 + 1] * V[3 + j] + M[i * 3 + 2] * V[6 + j]; st.V = o; };
    return {
      name: 'Orb 2',
      setScale(n, v) { if (n in st.sc) st.sc[n] = Math.max(0.1, Math.min(4, +v || 1)); },
      rotate(dx, dy, dts) { rot(dx, dy); if (dts > 0.001) { st.vx = Math.max(-4000, Math.min(4000, st.vx + (dx / dts - st.vx) * 0.5)); st.vy = Math.max(-4000, Math.min(4000, st.vy + (dy / dts - st.vy) * 0.5)); } st.lm = performance.now(); },
      grab() { st.hold = 1; st.vx = st.vy = 0; if (window.orb && window.orb.event) window.orb.event('rotation'); },
      release() { st.hold = 0; if (performance.now() - st.lm > 90) st.vx = st.vy = 0; },
      reset() { st.V = [1,0,0,0,1,0,0,0,1]; st.vx = st.vy = 0; },
      moving() { return !st.hold && Math.abs(st.vx) + Math.abs(st.vy) > 2; },
      front(g) {   // drawn after the label: the near halves of the word's orbit rings + the near half of the crescent
        const { ctx, e } = g; if (!st.P) return; g.part('ring'); const LW = st.LW || 1;
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const P = (A, w, style) => { ctx.lineWidth = w; ctx.strokeStyle = style; ctx.beginPath(); for (let i = 0; i < A.length; i += 4) { ctx.moveTo(A[i], A[i + 1]); ctx.lineTo(A[i + 2], A[i + 3]); } ctx.stroke(); };
        const fl = (Arr, al, wm) => { for (let b = 0; b < 4; b++) { const A = Arr[b]; if (!A.length) continue; if (b >= 2) P(A, LW * wm * 3.4, rgb(CL[b], 0.05 * al)); P(A, LW * wm, rgb(CL[b], Math.min(1, AL[b] * al))); } };
        CL = st.P.cres; fl(CF, 1, 0.8); CL = st.P.ring; fl(LF, 0.9 * (1 + 0.25 * e), 0.85);
        for (const f of st.AF) P(f[0], f[1], rgb(CL[3], f[2]));
        for (let i = 0; i < LBE.length; i += 3) if (LBE[i + 2] > 0) { ctx.fillStyle = rgb(CL[2], 0.14); ctx.beginPath(); ctx.arc(LBE[i], LBE[i + 1], LW * 4.5, 0, PI * 2); ctx.fill(); ctx.fillStyle = rgb(CL[3], 0.95); ctx.beginPath(); ctx.arc(LBE[i], LBE[i + 1], LW * 1.7, 0, PI * 2); ctx.fill(); }
        ctx.restore();
      },
      draw(g) {
        const { ctx, cx, cy, R, e, l, t, dt, rgba, S } = g;
        const sp = 0.5 + 1.0 * e + 0.8 * l; st.k += dt * sp;
        st.Rp = R; if (!st.hold && Math.abs(st.vx) + Math.abs(st.vy) > 2) { rot(st.vx * dt, st.vy * dt); const dc = Math.exp(-dt * 2.2); st.vx *= dc; st.vy *= dc; } else if (!st.hold) st.vx = st.vy = 0;
        const V = st.V;
        const P = st.P = { maze: pal(S.cm.o2maze), ring: pal(S.cm.o2ring), cres: pal(S.cm.o2cres), core: pal(S.cm.o2core) };
        const LW = Math.max(0.7, R * 0.0062), vis = 0.88 + 0.08 * e + 0.03 * l;
        const path = (A, w, style) => { ctx.lineWidth = w; ctx.strokeStyle = style; ctx.beginPath(); for (let i = 0; i < A.length; i += 4) { ctx.moveTo(A[i], A[i + 1]); ctx.lineTo(A[i + 2], A[i + 3]); } ctx.stroke(); };
        const flush = (al, wm, BB = B) => { for (let b = 0; b < 4; b++) { const A = BB[b]; if (!A.length) continue; if (b >= 2) path(A, LW * wm * 3.4, rgb(CL[b], 0.05 * al)); path(A, LW * wm, rgb(CL[b], Math.min(1, AL[b] * al))); } };
        let PX = 0, PY = 0, PZ = 0;
        const pj = (x, y, z) => { PX = V[0] * x + V[1] * y + V[2] * z; PY = V[3] * x + V[4] * y + V[5] * z; PZ = V[6] * x + V[7] * y + V[8] * z; }, pp = (u, w) => [cx + R * (V[0] * u + V[1] * w), cy + R * (V[3] * u + V[4] * w)];
        /* backdrop */
        g.part('haze');
        const hz = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.35 * S.hr);
        hz.addColorStop(0, rgba([255, 150, 60], Math.min(1, (0.07 + 0.08 * e) * S.glow * S.hs))); hz.addColorStop(0.7, rgba([230, 110, 30], Math.min(1, 0.03 * S.glow * S.hs))); hz.addColorStop(1, rgba([200, 80, 20], 0));
        ctx.fillStyle = hz; ctx.beginPath(); ctx.arc(cx, cy, R * 1.4 * S.hr, 0, PI * 2); ctx.fill();
        g.part('core');
        const bd = ctx.createRadialGradient(cx, cy, 0, cx, cy, R); bd.addColorStop(0, 'rgba(40,14,2,0.45)'); bd.addColorStop(1, 'rgba(10,4,0,0.2)');
        ctx.fillStyle = bd; ctx.beginPath(); ctx.arc(cx, cy, R * 1.02, 0, PI * 2); ctx.fill();
        g.part('ring');
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        /* maze layers (the crescent is a 3D band: it swings across the front of the orb, goes round the back and returns) */
        const Bb = [[], [], [], []];
        for (const L of LAY) {
          if (L === cres) {
            const th = L.ph + 0.3 * st.k, cY = Math.cos(th), sY = Math.sin(th), ta = st.k * 0.11 + 0.2, cX = Math.cos(ta), sX = Math.sin(ta), ro = -0.25 + 0.15 * Math.sin(st.k * 0.1), cR = Math.cos(ro), sR = Math.sin(ro);
            for (let b = 0; b < 4; b++) { B[b].length = 0; Bb[b].length = 0; CF[b].length = 0; }
            const pr3 = (x, y) => { x *= st.sc.cres; y *= st.sc.cres; const z1 = -x * sY, x1 = x * cY, y2 = y * cX - z1 * sX, z2 = y * sX + z1 * cX; PX = x1 * cR - y2 * sR; PY = x1 * sR + y2 * cR; PZ = z2; pj(PX, PY, PZ); };
            for (let i = 0; i < L.n; i++) {
              const q = Math.floor(t * L.f[i] + L.p[i]); let h = Math.sin(q * 12.9898 + L.p[i] * 78.233) * 43758.5453; h -= Math.floor(h); if (h > vis) continue;
              const j = i * 4; pr3(L.s[j], L.s[j + 1]); const X1 = cx + R * PX, Y1 = cy + R * PY, Z1 = PZ; pr3(L.s[j + 2], L.s[j + 3]);
              (Z1 + PZ > 0 ? CF : Bb)[L.c[i]].push(X1, Y1, cx + R * PX, cy + R * PY);
            }
            CL = P.cres; flush(0.4, 0.8, Bb); continue;
          }
          const ang = L.osc ? L.ph + L.osc * Math.sin(st.k * 0.22) : L.ph + L.sp * st.k, c = Math.cos(ang), s = Math.sin(ang); for (let b = 0; b < 4; b++) Bb[b].length = 0;
          for (let b = 0; b < 4; b++) B[b].length = 0;
          for (let i = 0; i < L.n; i++) {
            const q = Math.floor(t * L.f[i] + L.p[i]); let h = Math.sin(q * 12.9898 + L.p[i] * 78.233) * 43758.5453; h -= Math.floor(h); if (h > vis) continue;
            const j = i * 4, x1 = L.s[j], y1 = L.s[j + 1], x2 = L.s[j + 2], y2 = L.s[j + 3];
            { const u1 = x1 * c - y1 * s, w1 = x1 * s + y1 * c, u2 = x2 * c - y2 * s, w2 = x2 * s + y2 * c, z1 = Math.sqrt(Math.max(0, 1 - u1 * u1 - w1 * w1)), z2 = Math.sqrt(Math.max(0, 1 - u2 * u2 - w2 * w2));
              for (const sg of [1, -1]) { const a1 = V[0] * u1 + V[1] * w1 + V[2] * z1 * sg, b1 = V[3] * u1 + V[4] * w1 + V[5] * z1 * sg, a2 = V[0] * u2 + V[1] * w2 + V[2] * z2 * sg, b2 = V[3] * u2 + V[4] * w2 + V[5] * z2 * sg, d = V[6] * (u1 + u2) + V[7] * (w1 + w2) + V[8] * (z1 + z2) * sg;
                (d > 0 ? B : Bb)[L.c[i]].push(cx + R * a1, cy + R * b1, cx + R * a2, cy + R * b2); } }
          }
          CL = P.maze; flush(L === mid ? 0.7 : 1, 0.8); flush(0.28, 0.8, Bb);
        }
        CL = P.core;
        /* core: spinning wire sphere, with the rings orbiting around it in 3D */
        const cs = 0.22 * (1 + 0.05 * l), spin = st.k * 0.9, cS = Math.cos(spin), sS = Math.sin(spin), cT = Math.cos(0.45), sT = Math.sin(0.45), cZ = Math.cos(0.35), sZ = Math.sin(0.35);
        const sphP = (x, y, z) => { const x1 = x * cS + z * sS, z1 = -x * sS + z * cS, y2 = y * cT - z1 * sT, z2 = y * sT + z1 * cT; PX = x1 * cZ - y2 * sZ; PY = x1 * sZ + y2 * cZ; PZ = z2; pj(PX, PY, PZ); };
        const Fr = [[], [], [], []], Bk = [[], [], [], []];
        const flushFB = (wm, al) => { for (let b = 0; b < 4; b++) { const A = Bk[b]; if (A.length) path(A, LW * wm, rgb(CL[b], Math.min(1, AL[b] * al * 0.38))); }
          for (let b = 0; b < 4; b++) { const A = Fr[b]; if (!A.length) continue; if (b >= 2) path(A, LW * wm * 3.4, rgb(CL[b], 0.05 * al)); path(A, LW * wm, rgb(CL[b], Math.min(1, AL[b] * al))); } };
        const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * cs * 1.15); bg.addColorStop(0, rgb(CL[2], 0.3 + 0.2 * e)); bg.addColorStop(0.75, rgb(CL[1], 0.1)); bg.addColorStop(1, rgb(CL[0], 0));
        ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(cx, cy, R * cs * 1.15, 0, PI * 2); ctx.fill();
        for (let b = 0; b < 4; b++) { Fr[b].length = 0; Bk[b].length = 0; }
        for (let i = 0; i < SPHN; i++) { const j = i * 9; if (hsh(Math.floor(t * SPH[j + 7] + SPH[j + 8]), SPH[j + 8]) > vis + 0.04) continue;
          sphP(SPH[j], SPH[j + 1], SPH[j + 2]); const x1 = cx + R * cs * PX, y1 = cy + R * cs * PY, z1 = PZ; sphP(SPH[j + 3], SPH[j + 4], SPH[j + 5]);
          (z1 + PZ > 0 ? Fr : Bk)[SPH[j + 6]].push(x1, y1, cx + R * cs * PX, cy + R * cs * PY); }
        flushFB(0.9, 1.15 * (1 + 0.2 * e));
        /* orbit rings */
        for (let b = 0; b < 4; b++) { Fr[b].length = 0; Bk[b].length = 0; }
        const pul = 1 + 0.04 * l, beads = [];
        for (const rg of ORBR) {
          const psi = rg.ps0 + rg.pr * st.k, cP = Math.cos(psi), sP = Math.sin(psi), cth = Math.cos(rg.th), sth = Math.sin(rg.th), a0 = rg.sp * st.k;
          const rp = an => { const x = Math.cos(an) * rg.r * pul * st.sc.orbr, y0 = Math.sin(an) * rg.r * pul * st.sc.orbr, y = y0 * cth; PX = x * cP - y * sP; PY = x * sP + y * cP; PZ = y0 * sth; pj(PX, PY, PZ); };
          for (const d of rg.dashes) { const n = Math.max(2, Math.ceil((d[1] - d[0]) / 0.1)); let px = 0, py = 0, pz = 0;
            for (let j = 0; j <= n; j++) { rp(d[0] + (d[1] - d[0]) * j / n + a0); const X = cx + R * PX, Y = cy + R * PY; if (j) (pz + PZ > 0 ? Fr : Bk)[rg.c].push(px, py, X, Y); px = X; py = Y; pz = PZ; } }
          if (rg.bead) { rp(a0 + 1.3); beads.push(cx + R * PX, cy + R * PY, PZ > 0 ? 1 : 0.35); }
        }
        flushFB(0.85, 1 + 0.25 * e);
        for (let i = 0; i < beads.length; i += 3) { const bx = beads[i], by = beads[i + 1], ba = beads[i + 2];
          ctx.fillStyle = rgb(CL[2], 0.14 * ba); ctx.beginPath(); ctx.arc(bx, by, LW * 4.5, 0, PI * 2); ctx.fill();
          ctx.fillStyle = rgb(CL[3], 0.95 * ba); ctx.beginPath(); ctx.arc(bx, by, LW * 1.7, 0, PI * 2); ctx.fill(); }
        CL = P.ring;
        /* long shallow arcs */
        const NS = 64, NL = 6;
        const ell = (ox, oy, ra, rb, tilt, a0, span, strands, sep, w, al, col) => {
          const ct = Math.cos(tilt), sn = Math.sin(tilt), lv = Array.from({ length: NL }, () => []);
          for (const sd of strands) { let px = 0, py = 0;
            for (let j = 0; j <= NS; j++) { const an = a0 + span * j / NS, ex = Math.cos(an) * ra, ey = Math.sin(an) * rb * (1 + sd * sep), uu = ox + ex * ct - ey * sn, ww = oy + ex * sn + ey * ct, zz = Math.sqrt(Math.max(0, 1 - uu * uu - ww * ww)), X = cx + R * (V[0] * uu + V[1] * ww + V[2] * zz), Y = cy + R * (V[3] * uu + V[4] * ww + V[5] * zz);
              if (j) { const tp = Math.pow(Math.sin(PI * (j - 0.5) / NS), 0.7); lv[Math.min(NL - 1, Math.floor(tp * NL))].push(px, py, X, Y); } px = X; py = Y; } }
          for (let L = 0; L < NL; L++) { const A = lv[L]; if (!A.length) continue; const wl = (L + 1) / NL; path(A, LW * w * (0.5 + 0.8 * wl), rgb(col, Math.min(1, al * (0.2 + 0.8 * wl) * (1 + 0.2 * e)))); }
        };
        const k = st.k;
        /* the bright 3-strand ring: a real 3D orbit around the core / word. It flips over about the horizontal axis (face-on circle, then edge-on line through the word, then the other face), yaws a little, and its bright tapered arc also travels round the ring. Back half behind the word, front half in front(). */
        st.AF.length = 0;
        { const wx = k * 0.5, cw = Math.cos(wx), sw = Math.sin(wx), ps = 0.55 * Math.sin(k * 0.19), cp = Math.cos(ps), sp2 = Math.sin(ps), ro = 0.15 * Math.sin(k * 0.13) - 0.1, cr = Math.cos(ro), sr = Math.sin(ro), a0 = k * 0.45, span = PI * 1.7;
          const lvF = Array.from({ length: NL }, () => []), lvB = Array.from({ length: NL }, () => []);
          for (const sd of [-1, 0, 1]) { let px = 0, py = 0, pz = 0;
            for (let j = 0; j <= NS; j++) { const an = a0 + span * j / NS, x = Math.cos(an), y0 = Math.sin(an) * (1 + sd * 0.035), y = y0 * cw, z = y0 * sw, X1 = x * cp + z * sp2, Z1 = -x * sp2 + z * cp, X2 = X1 * cr - y * sr, Y2 = X1 * sr + y * cr, X = cx + R * st.sc.af * (V[0] * X2 + V[1] * Y2 + V[2] * Z1), Y = cy + R * st.sc.af * (V[3] * X2 + V[4] * Y2 + V[5] * Z1), Zr = st.sc.af * (V[6] * X2 + V[7] * Y2 + V[8] * Z1);
              if (j) { const tp = Math.pow(Math.sin(PI * (j - 0.5) / NS), 0.7), lv = Math.min(NL - 1, Math.floor(tp * NL)); (pz + Zr > 0 ? lvF : lvB)[lv].push(px, py, X, Y); } px = X; py = Y; pz = Zr; } }
          for (let L = 0; L < NL; L++) { const wl = (L + 1) / NL, w = LW * 1.4 * (0.5 + 0.8 * wl), al = Math.min(1, (0.2 + 0.8 * wl) * (1 + 0.2 * e));
            if (lvB[L].length) path(lvB[L], w, rgb(CL[3], al * 0.4)); if (lvF[L].length) st.AF.push([lvF[L], w, al]); } }
        ell(0.02, 0.02, 1.1 * st.sc.ell, 0.9 * st.sc.ell, 1.3 + 0.2 * Math.sin(k * 0.1), 2.2 + k * 0.09, 1.9, [0, 1], 0.03, 1.0, 0.55, CL[2]);
        /* cracks */
        CL = P.core;
        for (const c of CRK) {
          const ph = c.a0 + c.wob * Math.sin(k * c.ws + c.ph), dx = Math.cos(ph), dy = Math.sin(ph), nx = -dy, ny = dx, L1 = c.len * (1 + 0.18 * e), L0 = c.back * (1 + 0.12 * e);
          const ox = c.cx + 0.02 * Math.sin(k * 0.4 + c.ph), oy = c.cy + 0.02 * Math.cos(k * 0.37 + c.ph), pk = L0 / (L0 + L1);
          for (const sd of [-1, 0, 1]) { const of = sd * c.sp, A0 = pp(ox - dx * L0 + nx * of, oy - dy * L0 + ny * of), A1 = pp(ox + dx * L1 + nx * of, oy + dy * L1 + ny * of), x0 = A0[0], y0 = A0[1], x1 = A1[0], y1 = A1[1];
            const gr = ctx.createLinearGradient(x0, y0, x1, y1), a = c.al * (sd ? 0.55 : 1) * (1 + 0.25 * e);
            gr.addColorStop(0, rgb(CL[1], 0)); gr.addColorStop(pk, rgb(CL[3], Math.min(1, a))); gr.addColorStop(1, rgb(CL[1], 0));
            ctx.strokeStyle = gr; ctx.lineWidth = LW * c.w * (sd ? 0.7 : 1.1); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
            if (!sd && c.al > 0.9) { ctx.lineWidth = LW * 4; const g2 = ctx.createLinearGradient(x0, y0, x1, y1); g2.addColorStop(0, rgb(CL[1], 0)); g2.addColorStop(pk, rgb(CL[2], 0.09)); g2.addColorStop(1, rgb(CL[1], 0)); ctx.strokeStyle = g2; ctx.stroke(); } }
        }
        CL = P.ring;
        /* rings orbiting the PRAGON word: back halves here (behind the word), front halves in front() */
        const LB = [[], [], [], []]; for (let b = 0; b < 4; b++) LF[b].length = 0; LBE.length = 0; st.LW = LW;
        for (const r of LR) {
          const om = r.ph + r.sp * k, cw = Math.cos(om), sw = Math.sin(om), cz = Math.cos(r.rz), sz = Math.sin(r.rz), a0 = r.as * k;
          const lp = an => { const x = Math.cos(an) * r.a, y0 = Math.sin(an) * r.b, y = y0 * cw; PX = (x * cz - y * sz) * pul * st.sc.lr; PY = (x * sz + y * cz) * pul * st.sc.lr; PZ = y0 * sw; pj(PX, PY, PZ); };
          for (const d of r.dashes) { const n = Math.max(2, Math.ceil((d[1] - d[0]) / 0.1)); let px = 0, py = 0, pz = 0;
            for (let j = 0; j <= n; j++) { lp(d[0] + (d[1] - d[0]) * j / n + a0); const X = cx + R * PX, Y = cy + R * PY; if (j) (pz + PZ > 0 ? LF : LB)[r.c].push(px, py, X, Y); px = X; py = Y; pz = PZ; } }
          lp(a0 + 0.9); LBE.push(cx + R * PX, cy + R * PY, PZ);
        }
        flush(0.45, 0.85, LB);
        for (let i = 0; i < LBE.length; i += 3) if (LBE[i + 2] <= 0) { ctx.fillStyle = rgb(CL[3], 0.4); ctx.beginPath(); ctx.arc(LBE[i], LBE[i + 1], LW * 1.5, 0, PI * 2); ctx.fill(); }
        ctx.restore();
        /* soft dark patch so the PRAGON label stays readable */
        g.part('core');
        const sc2 = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.56); sc2.addColorStop(0, 'rgb(200,150,100)'); sc2.addColorStop(1, 'rgb(255,255,255)');
        ctx.save(); ctx.translate(cx, cy); ctx.scale(1, 0.3); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = sc2; ctx.beginPath(); ctx.arc(0, 0, R * 0.56, 0, PI * 2); ctx.fill(); ctx.restore();
      }
    };
  })();
  window.ORB2 = ORB2;
})();
