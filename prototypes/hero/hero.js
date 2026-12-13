(() => {
  const NS = "http://www.w3.org/2000/svg";
  const fig = document.getElementById("schematic");
  const svg = document.getElementById("svg");
  const gEdges = document.getElementById("edges");
  const gNodes = document.getElementById("nodes");
  const gTokens = document.getElementById("tokens");
  const gBus = document.getElementById("bus");
  const logEl = document.getElementById("log");
  const canvas = svg.parentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const NODES = [
    { id: "intake", legacy: ["Broker intake", "PDF via email"], prod: ["01 Intake", "broker portal · schema"] },
    { id: "docs", legacy: ["Bank statements", "manual re-key"], prod: ["02 Doc parsing", "extract · validate"] },
    { id: "kyc", legacy: ["KYC / AML", "separate vendor UI"], prod: ["03 KYC / AML", "sanctions · ABN · ID"] },
    { id: "score", legacy: ["Prompt wrapper", "no eval · no log"], prod: ["04 Risk scoring", "rules + LLM · your keys"], flag: "PII → 3rd-party API" },
    { id: "human", legacy: ["Credit inbox", "who has it?"], prod: ["05 Human review", "analyst · HITL"] },
    { id: "decision", legacy: ["Decision", "phone call"], prod: ["06 Decision", "reason codes"] },
    { id: "email", legacy: ["Email thread", "RE: RE: FW: app"], prod: null },
    { id: "excel", legacy: ["Excel", "pricing_v7_FINAL.xlsx"], prod: null },
    { id: "oracle", legacy: ["Core export", "nightly CSV"], prod: null },
  ];
  const FLOW = ["intake", "docs", "kyc", "score", "human", "decision"];

  const LEGACY_EDGES = [
    ["intake", "email"], ["email", "excel"], ["excel", "docs"], ["docs", "email"],
    ["email", "kyc"], ["excel", "score", "broken"], ["score", "human", "broken"],
    ["kyc", "human"], ["human", "email"], ["human", "decision"], ["oracle", "excel"], ["decision", "oracle", "broken"],
  ];

  const LAYOUTS = {
    wide: {
      vb: [1200, 400], w: 162, h: 52,
      legacy: { intake: [60, 50], email: [330, 36], excel: [560, 150], docs: [250, 250], kyc: [790, 52], score: [700, 300], human: [980, 190], decision: [1010, 320], oracle: [420, 320] },
      prod: (i) => [36 + i * 192, 150],
      bus: { x1: 40, y1: 300, x2: 1160, y2: 300 },
      boundary: [20, 72, 1160, 270],
    },
    narrow: {
      vb: [360, 660], w: 140, h: 48,
      legacy: { intake: [20, 34], email: [196, 70], excel: [28, 178], docs: [200, 214], oracle: [20, 330], kyc: [200, 340], score: [36, 458], human: [200, 480], decision: [110, 584] },
      prod: (i) => [28, 60 + i * 96],
      bus: { x1: 300, y1: 60, x2: 300, y2: 588 },
      boundary: [12, 24, 336, 616],
    },
  };

  let layoutKey = "wide";
  let state = fig.dataset.state || "legacy";
  let L = LAYOUTS[layoutKey];
  const pos = {};      // current [x, y, opacity]
  const nodeEls = {};
  let userTouched = false;

  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  function target(id, st) {
    const node = NODES.find((n) => n.id === id);
    if (st === "prod" || st === "production") {
      const i = FLOW.indexOf(id);
      if (i === -1) { const [x, y] = L.legacy[id]; return [x, y, 0]; }
      const [x, y] = L.prod(i);
      return [x, y, 1];
    }
    const [x, y] = L.legacy[id];
    return [x, y, node ? 1 : 0];
  }

  function buildNodes() {
    gNodes.textContent = "";
    for (const n of NODES) {
      const g = el("g", { class: "node", "data-id": n.id }, gNodes);
      el("rect", { width: L.w, height: L.h }, g);
      const lbl = el("text", { class: "lbl", x: 10, y: 21 }, g);
      const sub = el("text", { class: "sub", x: 10, y: 38 }, g);
      const flag = n.flag ? el("text", { class: "flag", x: 0, y: L.h + 14 }, g) : null;
      if (flag) flag.textContent = n.flag;
      nodeEls[n.id] = { g, lbl, sub, flag, data: n };
    }
  }

  function paintLabels() {
    const prod = state === "production";
    for (const id in nodeEls) {
      const { g, lbl, sub, flag, data } = nodeEls[id];
      const txt = prod ? data.prod || data.legacy : data.legacy;
      lbl.textContent = txt[0];
      sub.textContent = txt[1];
      g.classList.toggle("is-risk", !prod && (id === "score" || id === "email" || id === "excel"));
      g.classList.toggle("is-human", prod && id === "human");
      if (flag) flag.style.opacity = prod ? 0 : 1;
    }
  }

  function placeNodes() {
    for (const id in nodeEls) {
      const [x, y, o] = pos[id];
      const g = nodeEls[id].g;
      g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      g.style.opacity = o.toFixed(3);
    }
  }

  const center = (id) => [pos[id][0] + L.w / 2, pos[id][1] + L.h / 2];

  function drawEdges(mix) {
    gEdges.textContent = "";
    // legacy edges fade out as mix -> 1
    if (mix < 1) {
      for (const [a, b, kind] of LEGACY_EDGES) {
        const [x1, y1] = center(a), [x2, y2] = center(b);
        const dx = x2 - x1, dy = y2 - y1;
        const bend = 0.35;
        const d = `M${x1} ${y1} C${x1 + dx * bend - dy * 0.25} ${y1 + dy * bend + dx * 0.15} ${x2 - dx * bend + dy * 0.2} ${y2 - dy * bend - dx * 0.1} ${x2} ${y2}`;
        el("path", { d, class: `edge legacy${kind ? " broken" : ""}`, style: `opacity:${(1 - mix).toFixed(3)}` }, gEdges);
      }
    }
    if (mix > 0) {
      for (let i = 0; i < FLOW.length - 1; i++) {
        const a = FLOW[i], b = FLOW[i + 1];
        let d;
        if (layoutKey === "wide") {
          const y = pos[a][1] + L.h / 2, y2 = pos[b][1] + L.h / 2;
          const x1 = pos[a][0] + L.w, x2 = pos[b][0];
          const mx = (x1 + x2) / 2;
          d = `M${x1} ${y} H${mx} V${y2} H${x2}`;
        } else {
          const x = pos[a][0] + L.w / 2, x2 = pos[b][0] + L.w / 2;
          const y1 = pos[a][1] + L.h, y2 = pos[b][1];
          const my = (y1 + y2) / 2;
          d = `M${x} ${y1} V${my} H${x2} V${y2}`;
        }
        el("path", { d, class: "edge prod", style: `opacity:${mix.toFixed(3)}` }, gEdges);
      }
    }
  }

  function drawBus(mix) {
    gBus.textContent = "";
    if (mix <= 0) return;
    const g = el("g", { style: `opacity:${mix.toFixed(3)}` }, gBus);
    const [bx, by, bw, bh] = L.boundary;
    el("rect", { x: bx, y: by, width: bw, height: bh, class: "boundary" }, g);
    const t = el("text", { class: "boundary-label", x: bx + 10, y: by + 16 }, g);
    t.textContent = "YOUR CLOUD · BYOK · NO PII EGRESS";
    const { x1, y1, x2, y2 } = L.bus;
    el("line", { x1, y1, x2, y2, class: "bus-line" }, g);
    const bl = el("text", { class: "bus-label" }, g);
    bl.textContent = "AUDIT LOG · APPEND-ONLY";
    if (layoutKey === "wide") { bl.setAttribute("x", x1); bl.setAttribute("y", y1 + 18); }
    else { bl.setAttribute("transform", `translate(${x1 + 14} ${y1}) rotate(90)`); }
    FLOW.forEach((id) => {
      let a, b, tx, ty;
      if (layoutKey === "wide") {
        const cx = pos[id][0] + L.w / 2; a = [cx, pos[id][1] + L.h]; b = [cx, y1]; tx = cx - 3; ty = y1 - 3;
      } else {
        const cy = pos[id][1] + L.h / 2; a = [pos[id][0] + L.w, cy]; b = [x1, cy]; tx = x1 - 3; ty = cy - 3;
      }
      el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: "bus-drop" }, g);
      el("rect", { x: tx, y: ty, width: 6, height: 6, class: "bus-tick", "data-tick": id }, g);
    });
  }

  let mix = state === "production" ? 1 : 0;
  function render() {
    placeNodes();
    drawBus(mix);
    drawEdges(mix);
  }

  function setLayout() {
    const k = canvas.clientWidth < 640 ? "narrow" : "wide";
    if (k === layoutKey && svg.getAttribute("viewBox")) return;
    layoutKey = k; L = LAYOUTS[k];
    svg.setAttribute("viewBox", `0 0 ${L.vb[0]} ${L.vb[1]}`);
    buildNodes();
    for (const n of NODES) pos[n.id] = target(n.id, state);
    paintLabels();
    tokens.length = 0; gTokens.textContent = "";
    render();
  }

  // ---------- state transition ----------
  let anim = null;
  function setState(next, fromUser) {
    if (fromUser) userTouched = true;
    if (next === state) return;
    state = next;
    fig.dataset.state = next;
    fig.querySelectorAll(".toggle button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.set === next)));
    paintSpec();
    paintLabels();
    tokens.length = 0; gTokens.textContent = "";
    log(next === "production"
      ? [["t"], ["ok", "deploy"], ["", "pipeline v1 · 6 steps · audit on · BYOK"]]
      : [["t"], ["bad", "revert"], ["", "back to inbox + spreadsheet"]]);

    const from = {}; for (const id in pos) from[id] = pos[id].slice();
    const to = {}; for (const n of NODES) to[n.id] = target(n.id, next);
    const m0 = mix, m1 = next === "production" ? 1 : 0;
    if (reduce) { for (const id in to) pos[id] = to[id]; mix = m1; render(); return; }
    const t0 = performance.now(), dur = 1100;
    cancelAnimationFrame(anim);
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      for (const id in to) {
        // stagger by flow index so the graph "untangles" left to right
        const i = Math.max(0, FLOW.indexOf(id));
        const lt = Math.min(1, Math.max(0, (t - i * 0.05) / 0.75));
        const e = ease(lt);
        pos[id] = from[id].map((v, k) => v + (to[id][k] - v) * e);
      }
      mix = m0 + (m1 - m0) * ease(t);
      render();
      if (t < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }

  // ---------- spec ----------
  const SPEC = {
    legacy: { audit: "0 / 6 steps", hitl: "none · shared inbox", keys: "vendor-held", pii: "yes · in prompt payload" },
    production: { audit: "6 / 6 steps", hitl: "step 05 · credit analyst", keys: "yours · BYOK", pii: "none" },
  };
  function paintSpec() {
    fig.querySelectorAll(".spec dd").forEach((dd) => { dd.textContent = SPEC[state][dd.dataset.k]; });
  }

  // ---------- log ----------
  const base = Date.UTC(2026, 0, 14, 9, 41, 0);
  const t0 = performance.now();
  const stamp = () => {
    const d = new Date(base + (performance.now() - t0) * 3);
    return d.toISOString().slice(11, 23);
  };
  const hex = () => Math.random().toString(16).slice(2, 8);
  function log(parts) {
    const li = document.createElement("li");
    for (const [cls, txt] of parts) {
      const s = document.createElement("span");
      if (cls) s.className = cls;
      s.textContent = (cls === "t" ? stamp() : txt) + " ";
      li.appendChild(s);
    }
    logEl.appendChild(li);
    while (logEl.children.length > 7) logEl.firstChild.remove();
  }

  // ---------- tokens ----------
  const tokens = [];
  let appNo = 2091, last = 0, running = true;
  const STEP_LOG = {
    intake: ["ok", "intake.received"], docs: ["ok", "docs.parsed"], kyc: ["ok", "kyc.pass"],
    score: ["ok", "risk.scored"], human: ["hold", "review.requested"], decision: ["ok", "decision.issued"],
  };
  const LEGACY_WALKS = [
    ["intake", "email", "excel", "docs", "email", "kyc", "human", "decision"],
    ["intake", "email", "excel", "score"],
    ["intake", "email", "kyc", "human", "email", "excel"],
    ["oracle", "excel", "score", "human"],
  ];

  function spawn() {
    appNo++;
    if (state === "production") {
      const hold = appNo % 3 === 0;
      tokens.push({ id: appNo, path: FLOW, seg: 0, t: 0, hold, held: 0, el: el("rect", { width: 7, height: 7, class: "token" }, gTokens) });
    } else {
      const path = LEGACY_WALKS[appNo % LEGACY_WALKS.length];
      tokens.push({ id: appNo, path, seg: 0, t: 0, legacy: true, el: el("rect", { width: 7, height: 7, class: "token" }, gTokens) });
    }
  }

  function tick(now) {
    if (!running) return;
    const dt = Math.min(64, now - (tick.prev || now)); tick.prev = now;
    if (now - last > (state === "production" ? 900 : 1300) && tokens.length < 9) { spawn(); last = now; }
    for (let i = tokens.length - 1; i >= 0; i--) {
      const k = tokens[i];
      const a = k.path[k.seg], b = k.path[k.seg + 1];
      if (!b) { k.el.remove(); tokens.splice(i, 1); continue; }
      // hold at human review
      if (!k.legacy && a === "human" && k.hold && k.held < 1400) {
        if (k.held === 0) { k.el.classList.add("held"); log([["t"], ["hold", "review.hold"], ["", `app_${k.id} · analyst: income docs unclear`]]); }
        k.held += dt;
        if (k.held >= 1400) { k.el.classList.remove("held"); log([["t"], ["ok", "review.approved"], ["", `app_${k.id} · by j.chen · reason R-12`]]); }
        const [cx, cy] = center(a);
        k.el.setAttribute("x", cx - 3.5); k.el.setAttribute("y", cy - 3.5);
        continue;
      }
      k.t += dt / (k.legacy ? 900 : 520);
      if (k.t >= 1) {
        k.t = 0; k.seg++;
        if (!k.legacy) {
          const s = STEP_LOG[b];
          if (s && !(b === "human" && !k.hold)) log([["t"], s, ["", `app_${k.id} · sha256:${hex()}`]]);
          else if (b === "human") log([["t"], ["ok", "review.auto"], ["", `app_${k.id} · within policy`]]);
          const tickEl = gBus.querySelector(`[data-tick="${b}"]`);
          if (tickEl) { tickEl.classList.add("on"); setTimeout(() => tickEl.classList.remove("on"), 240); }
        } else {
          const broken = LEGACY_EDGES.find((e) => e[0] === a && e[1] === b && e[2]);
          if (broken) {
            k.el.classList.add("lost");
            log([["t"], ["bad", "????"], ["", `app_${k.id} · ${a === "excel" ? "PII sent to external model · no record" : "lost between tools · no record"}`]]);
            k.dead = 600;
          } else if (b === "email") {
            log([["t"], ["", "--"], ["", `app_${k.id} · forwarded by email · not logged`]]);
          }
          if (k.seg >= k.path.length - 1) { k.el.remove(); tokens.splice(i, 1); continue; }
        }
      }
      if (k.dead !== undefined) {
        k.dead -= dt;
        k.el.style.opacity = Math.max(0, k.dead / 600);
        if (k.dead <= 0) { k.el.remove(); tokens.splice(i, 1); continue; }
      }
      const [x1, y1] = center(a), [x2, y2] = center(k.path[k.seg + 1] || a);
      let x, y;
      if (!k.legacy && layoutKey === "wide") {
        // follow the orthogonal path: horizontal, vertical, horizontal
        const mx = (x1 + x2) / 2;
        const tt = k.t;
        if (tt < 0.45) { x = x1 + (mx - x1) * (tt / 0.45); y = y1; }
        else if (tt < 0.55) { x = mx; y = y1 + (y2 - y1) * ((tt - 0.45) / 0.1); }
        else { x = mx + (x2 - mx) * ((tt - 0.55) / 0.45); y = y2; }
      } else {
        x = x1 + (x2 - x1) * k.t; y = y1 + (y2 - y1) * k.t;
      }
      k.el.setAttribute("x", (x - 3.5).toFixed(1)); k.el.setAttribute("y", (y - 3.5).toFixed(1));
    }
    requestAnimationFrame(tick);
  }

  // ---------- crosshair ----------
  const read = canvas.querySelector(".ch-read");
  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    canvas.style.setProperty("--x", x + "px");
    canvas.style.setProperty("--y", y + "px");
    const sx = Math.round((x / r.width) * L.vb[0]), sy = Math.round((y / r.height) * L.vb[1]);
    const hit = e.target.closest && e.target.closest(".node");
    const name = hit ? " · " + nodeEls[hit.dataset.id].lbl.textContent : "";
    read.textContent = `X ${String(sx).padStart(4, "0")}  Y ${String(sy).padStart(4, "0")}${name}`;
  });

  // ---------- wire up ----------
  fig.querySelectorAll(".toggle button").forEach((b) => b.addEventListener("click", () => setState(b.dataset.set, true)));
  setLayout();
  paintSpec();
  addEventListener("resize", () => { const prev = layoutKey; setLayout(); if (prev !== layoutKey) render(); });

  if (reduce) {
    log([["t"], ["", "motion reduced · static view"]]);
    return;
  }

  const io = new IntersectionObserver(([en]) => {
    const vis = en.isIntersecting && !document.hidden;
    if (vis && !running) { running = true; tick.prev = 0; requestAnimationFrame(tick); }
    if (!vis) running = false;
  });
  io.observe(fig);
  document.addEventListener("visibilitychange", () => { if (document.hidden) running = false; else if (!running) { running = true; tick.prev = 0; requestAnimationFrame(tick); } });
  requestAnimationFrame(tick);
  log([["t"], ["bad", "warn"], ["", "no audit trail configured"]]);
  setTimeout(() => { if (!userTouched) setState("production"); }, 3800);
})();
