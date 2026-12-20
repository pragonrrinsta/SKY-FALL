/* High-DPI concentric cyan holographic reactor core, subtle parallax, live
   telemetry sync, and unified close/Esc UX for Cryopod. */
(function () {
  const byId = (id) => document.getElementById(id);
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  /* ---- Crisp multi-ring cyan reactor drawn directly onto #orb3 ---- */
  const canvas = byId("orb3");
  const ctx = canvas?.getContext?.("2d");
  const TAU = Math.PI * 2;
  let size = 360;
  let dpr = 1;
  let active = false;
  let listening = false;
  let speed = 1;

  function resize() {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    size = Math.max(180, Math.round(rect.width || 360));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
  }
  resize();
  window.addEventListener("resize", resize);

  function arcBand(c, cx, cy, rInner, rOuter, a0, a1, fill, glow) {
    c.save();
    if (glow) {
      c.shadowColor = glow;
      c.shadowBlur = size * 0.03;
    }
    c.beginPath();
    c.arc(cx, cy, rOuter, a0, a1, false);
    c.arc(cx, cy, rInner, a1, a0, true);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    c.restore();
  }

  function drawReactor(t) {
    if (!ctx || !canvas) return;
    const c = ctx;
    const cx = size / 2;
    const cy = size / 2;
    const R = size * 0.47;

    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, size, size);

    /* Deep radial glass interior */
    const bg = c.createRadialGradient(cx, cy, R * 0.08, cx, cy, R * 0.96);
    bg.addColorStop(0, "rgba(0, 210, 240, 0.20)");
    bg.addColorStop(0.45, "rgba(2, 42, 62, 0.62)");
    bg.addColorStop(0.84, "rgba(1, 26, 40, 0.72)");
    bg.addColorStop(1, "rgba(0, 120, 155, 0.0)");
    c.fillStyle = bg;
    c.beginPath();
    c.arc(cx, cy, R * 0.96, 0, TAU);
    c.fill();

    /* Outer fine protractor tick dial */
    const ticks = 144;
    c.save();
    c.translate(cx, cy);
    c.rotate(t * 0.05);
    for (let i = 0; i < ticks; i++) {
      const a = (i / ticks) * TAU;
      const major = i % 12 === 0;
      const mid = i % 6 === 0;
      const r0 = R * (major ? 0.875 : mid ? 0.9 : 0.915);
      const r1 = R * 0.965;
      c.strokeStyle = major
        ? "rgba(110, 246, 255, 0.9)"
        : "rgba(0, 215, 245, 0.36)";
      c.lineWidth = major ? 1.5 : 0.9;
      c.beginPath();
      c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      c.stroke();
    }
    c.restore();

    /* Translucent cyan outer ring rim */
    c.save();
    c.shadowColor = "rgba(0, 229, 255, 0.55)";
    c.shadowBlur = size * 0.04;
    c.strokeStyle = "rgba(0, 225, 255, 0.32)";
    c.lineWidth = R * 0.055;
    c.beginPath();
    c.arc(cx, cy, R * 0.805, 0, TAU);
    c.stroke();
    c.restore();

    c.strokeStyle = "rgba(96, 242, 255, 0.72)";
    c.lineWidth = 1.4;
    c.beginPath();
    c.arc(cx, cy, R * 0.835, 0, TAU);
    c.stroke();

    c.strokeStyle = "rgba(0, 210, 240, 0.38)";
    c.lineWidth = 1;
    c.beginPath();
    c.arc(cx, cy, R * 0.77, 0, TAU);
    c.stroke();

    /* Counter-rotating outer segmented telemetry ring */
    c.save();
    c.translate(cx, cy);
    c.rotate(-t * 0.14);
    for (let i = 0; i < 6; i++) {
      const a0 = (i / 6) * TAU + 0.08;
      const a1 = a0 + (i % 2 === 0 ? 0.62 : 0.36);
      c.strokeStyle =
        i % 2 === 0 ? "rgba(56, 236, 255, 0.85)" : "rgba(0, 190, 225, 0.45)";
      c.lineWidth = i % 2 === 0 ? 2.6 : 1.5;
      c.beginPath();
      c.arc(0, 0, R * 0.695, a0, a1);
      c.stroke();
    }
    /* Fine dotted rail */
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * TAU;
      c.fillStyle =
        i % 4 === 0 ? "rgba(122, 246, 255, 0.85)" : "rgba(0, 220, 250, 0.35)";
      c.beginPath();
      c.arc(Math.cos(a) * R * 0.635, Math.sin(a) * R * 0.635, i % 4 === 0 ? 1.8 : 1, 0, TAU);
      c.fill();
    }
    c.restore();

    /* Mid precision dashed bracket ring */
    c.save();
    c.translate(cx, cy);
    c.rotate(t * 0.22);
    const outerArcs = [
      [0.12, 1.18],
      [1.45, 2.4],
      [2.72, 3.65],
      [3.98, 4.92],
      [5.25, 5.95],
    ];
    for (const [a0, a1] of outerArcs) {
      arcBand(
        c,
        0,
        0,
        R * 0.515,
        R * 0.565,
        a0,
        a1,
        "rgba(0, 212, 245, 0.30)",
        null,
      );
      c.strokeStyle = "rgba(110, 246, 255, 0.78)";
      c.lineWidth = 1.4;
      c.beginPath();
      c.arc(0, 0, R * 0.565, a0, a1);
      c.stroke();
    }
    c.restore();

    /* Glowing thick electric-cyan energy core blocks */
    const pulse = listening
      ? 0.92 + Math.sin(t * 6) * 0.08
      : active
        ? 0.88 + Math.sin(t * 4) * 0.12
        : 0.78 + Math.sin(t * 1.6) * 0.06;
    c.save();
    c.translate(cx, cy);
    c.rotate(-t * 0.32);
    const energy = [
      [0.18, 1.32],
      [1.68, 2.52],
      [2.98, 4.3],
      [4.66, 5.88],
    ];
    for (let i = 0; i < energy.length; i++) {
      const [a0, a1] = energy[i];
      const bright = i % 2 === 0;
      arcBand(
        c,
        0,
        0,
        R * 0.34,
        R * 0.445,
        a0,
        a1,
        bright
          ? "rgba(0, 238, 255, " + (0.85 * pulse).toFixed(2) + ")"
          : "rgba(0, 190, 224, " + (0.58 * pulse).toFixed(2) + ")",
        bright ? "rgba(0, 240, 255, 0.75)" : "rgba(0, 195, 235, 0.45)",
      );
    }
    c.restore();

    /* Inner dark bezel + crisp reticle rings + glowing cyan lens pupil */
    c.fillStyle = "rgba(1, 16, 26, 0.92)";
    c.beginPath();
    c.arc(cx, cy, R * 0.3, 0, TAU);
    c.fill();

    c.strokeStyle = "rgba(96, 244, 255, 0.88)";
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(cx, cy, R * 0.285, 0, TAU);
    c.stroke();

    c.strokeStyle = "rgba(0, 210, 240, 0.45)";
    c.lineWidth = 1;
    c.beginPath();
    c.arc(cx, cy, R * 0.215, 0, TAU);
    c.stroke();

    const core = c.createRadialGradient(cx, cy, 0, cx, cy, R * 0.16);
    core.addColorStop(0, "rgba(190, 252, 255, " + pulse.toFixed(2) + ")");
    core.addColorStop(0.32, "rgba(0, 230, 255, " + (0.72 * pulse).toFixed(2) + ")");
    core.addColorStop(0.7, "rgba(0, 120, 165, 0.24)");
    core.addColorStop(1, "rgba(0, 40, 60, 0)");
    c.fillStyle = core;
    c.beginPath();
    c.arc(cx, cy, R * 0.16, 0, TAU);
    c.fill();

    c.strokeStyle = "rgba(122, 246, 255, 0.92)";
    c.lineWidth = 1.8;
    c.beginPath();
    c.arc(cx, cy, R * 0.115, 0, TAU);
    c.stroke();

    /* Four luminous anchor nodes where telemetry connectors meet the ring */
    const nodes = [
      Math.PI - 0.56,
      Math.PI + 0.56,
      -0.56,
      0.56,
    ];
    for (const a of nodes) {
      const nx = cx + Math.cos(a) * R * 0.805;
      const ny = cy + Math.sin(a) * R * 0.805;
      c.save();
      c.shadowColor = "#00f0ff";
      c.shadowBlur = 14;
      c.fillStyle = "#b8fbff";
      c.beginPath();
      c.arc(nx, ny, Math.max(3.2, R * 0.025), 0, TAU);
      c.fill();
      c.restore();
    }
  }

  let sim = 0;
  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    const targetSpeed = listening ? 2.4 : active ? 1.9 : 1;
    speed += (targetSpeed - speed) * Math.min(1, dt * 4);
    sim += dt * speed;
    drawReactor(reduced ? 0 : sim);
    if (!reduced) requestAnimationFrame(loop);
  }
  drawReactor(0);
  if (!reduced) requestAnimationFrame(loop);

  /* Tapping or pressing Enter/Space on the reactor opens the ring menu */
  if (canvas) {
    const openMenu = () =>
      canvas.dispatchEvent(new CustomEvent("orbtap", { bubbles: true }));
    canvas.addEventListener("click", openMenu);
    canvas.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMenu();
      }
    });
  }

  /* Subtle 3D tilt following cursor over the Home view */
  const reactor = byId("reactor");
  const home = byId("home");
  if (reactor && home && !reduced) {
    let raf = 0,
      tx = 0,
      ty = 0;
    const apply = () => {
      raf = 0;
      reactor.style.transform =
        "rotateX(" + ty.toFixed(2) + "deg) rotateY(" + tx.toFixed(2) + "deg)";
    };
    home.addEventListener("pointermove", (e) => {
      if (home.hidden) return;
      const r = home.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tx = nx * 12;
      ty = -ny * 9;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    home.addEventListener("pointerleave", () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    });
  }

  /* Sync live app data into the 4 holographic telemetry cards + reactor state */
  const sync = () => {
    const set = (id, text) => {
      const el = byId(id);
      if (el && el.textContent !== text) el.textContent = text;
    };
    const stateText = byId("state")?.textContent || "";
    listening = /^Listening/i.test(stateText);
    active =
      document.body.dataset.running === "1" || /^Working/i.test(stateText);

    set("hcModelVal", byId("model")?.textContent || "Local commands");
    const detail = byId("detail")?.textContent || "";
    set("hcModelMeta", detail.split("·")[0]?.trim() || "Ready");
    set("hcVoiceVal", byId("privacy")?.textContent || "Mic off");
    const micSel = byId("micDevice");
    const micText = micSel?.selectedOptions?.[0]?.textContent || "System default";
    set("hcVoiceMeta", micText);
    const hands = byId("hands");
    const review = byId("review")?.textContent || "Approvals";
    set(
      "hcCtrlVal",
      hands && !hands.hidden ? "Hands-free" : review.replace(/^Approvals:\s*/i, ""),
    );
    const smart = byId("smartMouse");
    set(
      "hcCtrlMeta",
      smart && !smart.closest("[hidden]")
        ? smart.checked
          ? "Smart mouse on"
          : "Direct click mode"
        : "Desktop ready",
    );
    const rel = byId("release")?.textContent || "Up to date";
    set("hcSysVal", rel);
    const cacheInfo = byId("sessionCacheInfo")?.textContent || "";
    const hk = byId("hotkey")?.textContent || "";
    set(
      "hcSysMeta",
      cacheInfo.includes("turns")
        ? cacheInfo.replace(/\s*\(RAM only\)/, "")
        : hk
          ? "Shortcut · " + hk
          : "Click to view activity",
    );
  };

  sync();
  if (window.MutationObserver) {
    const watch = [
      "state",
      "model",
      "detail",
      "privacy",
      "review",
      "hands",
      "release",
      "hotkey",
      "sessionCacheInfo",
    ];
    const mo = new MutationObserver(sync);
    for (const id of watch) {
      const el = byId(id);
      if (el)
        mo.observe(el, {
          childList: true,
          characterData: true,
          subtree: true,
          attributes: true,
        });
    }
    mo.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-running"],
    });
  }
  byId("micDevice")?.addEventListener("change", sync);
  byId("smartMouse")?.addEventListener("change", sync);

  /* Close buttons on every modal, popover, and subpage */
  const dialog = document.querySelector("dialog");
  byId("dialogClose")?.addEventListener("click", () => dialog?.close());

  const updateCard = byId("updateCard");
  const updates = byId("updates");
  byId("updateClose")?.addEventListener("click", (e) => {
    e.stopPropagation();
    updateCard?.classList.add("dismissed");
  });
  updates?.addEventListener("pointerleave", () => {
    updateCard?.classList.remove("dismissed");
  });

  /* Unified Escape handling: dialog -> ring -> update card -> subpage -> home */
  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (dialog?.open) {
      e.preventDefault();
      dialog.close();
      return;
    }
    const ring = byId("ringMenu");
    if (ring && !ring.hidden) return;
    if (
      updateCard &&
      !updateCard.classList.contains("dismissed") &&
      updates?.matches(":hover")
    ) {
      updateCard.classList.add("dismissed");
      return;
    }
    const onSubpage = ["voice", "models", "history"].some((id) => {
      const s = byId(id);
      return s && !s.hidden;
    });
    if (onSubpage && typeof tab === "function") {
      e.preventDefault();
      tab("home");
    }
  });
})();
