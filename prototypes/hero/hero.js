(() => {
  const NS = "http://www.w3.org/2000/svg";
  const sec = document.getElementById("shift");
  const svg = document.getElementById("svg");
  const gFrame = document.getElementById("frame");
  const gEdges = document.getElementById("edges");
  const gNodes = document.getElementById("nodes");
  const gTokens = document.getElementById("tokens");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Nodes that survive into "after" carry an index; the rest fade out.
  const NODES = [
    { id: "intake", before: ["Client intake", "PDFs by email"], after: ["Client intake", "One secure form"], i: 0 },
    { id: "sheet", before: ["Spreadsheets", "re-keyed by hand"], risk: true },
    { id: "ai", before: ["Unchecked AI tool", "customer data leaves"], after: ["AI extraction & checks", "Inside your cloud"], i: 1, risk: true },
    { id: "inbox", before: ["Shared inbox", "who has it?"], after: ["Human approval", "Analyst signs off"], i: 2, risk: true },
    { id: "decision", before: ["Decision", "by phone, unrecorded"], after: ["Audit-ready decision", "Every step logged"], i: 3 },
  ];
  const FLOW = ["intake", "ai", "inbox", "decision"];
  const BEFORE_EDGES = [
    ["intake", "sheet"], ["sheet", "ai", "broken"], ["ai", "inbox", "broken"],
    ["sheet", "inbox"], ["inbox", "sheet"], ["inbox", "decision"], ["intake", "inbox"],
  ];
  const WALKS = [
    ["intake", "sheet", "ai"],
    ["intake", "sheet", "inbox", "decision"],
    ["intake", "inbox", "sheet", "ai"],
  ];

  const LAYOUTS = {
    wide: {
      vb: [1200, 260], w: 230, h: 68,
      before: { intake: [30, 30], sheet: [330, 160], ai: [560, 26], inbox: [770, 150], decision: [950, 30] },
      after: (i) => [48 + i * 284, 106],
      frame: [24, 46, 1152, 182],
    },
    narrow: {
      vb: [360, 520], w: 230, h: 64,
      before: { intake: [16, 16], sheet: [114, 120], ai: [10, 228], inbox: [120, 336], decision: [20, 440] },
      after: (i) => [65, 64 + i * 112],
      frame: [40, 24, 280, 480],
    },
  };

  let L, layoutKey = "", state = "before", mix = 0;
  const pos = {}, els = {};
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); p && p.appendChild(n); return n; };

  function target(n, st) {
    if (st === "after") {
      if (n.i === undefined) { const [x, y] = L.before[n.id]; return [x, y, 0]; }
      const [x, y] = L.after(n.i); return [x, y, 1];
    }
    const [x, y] = L.before[n.id]; return [x, y, 1];
  }

  function build() {
    gNodes.textContent = "";
    for (const n of NODES) {
      const g = el("g", { class: "node" }, gNodes);
      el("rect", { width: L.w, height: L.h }, g);
      const t = el("text", { x: 18, y: 29 }, g);
      const s = el("text", { x: 18, y: 50, class: "sub" }, g);
      els[n.id] = { g, t, s, n };
    }
  }

  function labels() {
    const after = state === "after";
    for (const id in els) {
      const { g, t, s, n } = els[id];
      const txt = after && n.after ? n.after : n.before;
      t.textContent = txt[0]; s.textContent = txt[1];
      g.classList.toggle("is-risk", !after && !!n.risk);
      g.classList.toggle("is-human", after && id === "inbox");
    }
  }

  const c = (id) => [pos[id][0] + L.w / 2, pos[id][1] + L.h / 2];
  // Point where the line from a's centre towards b leaves a's box, so tokens never sit on labels.
  function edgePoint(a, b) {
    const [ax, ay] = c(a), [bx, by] = c(b);
    const dx = bx - ax, dy = by - ay;
    if (!dx && !dy) return [ax, ay];
    const s = Math.min(dx ? (L.w / 2 + 6) / Math.abs(dx) : Infinity, dy ? (L.h / 2 + 6) / Math.abs(dy) : Infinity);
    return [ax + dx * s, ay + dy * s];
  }

  function render() {
    for (const id in els) {
      const [x, y, o] = pos[id];
      els[id].g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      els[id].g.style.opacity = o.toFixed(3);
    }
    gEdges.textContent = ""; gFrame.textContent = "";
    if (mix < 1) for (const [a, b, k] of BEFORE_EDGES) {
      const [x1, y1] = c(a), [x2, y2] = c(b), dx = x2 - x1, dy = y2 - y1;
      el("path", { d: `M${x1} ${y1} C${x1 + dx * .4 - dy * .3} ${y1 + dy * .4 + dx * .12} ${x2 - dx * .4 + dy * .25} ${y2 - dy * .4 - dx * .1} ${x2} ${y2}`, class: `edge legacy${k ? " broken" : ""}`, style: `opacity:${1 - mix}` }, gEdges);
    }
    if (mix > 0) {
      for (let i = 0; i < FLOW.length - 1; i++) {
        const a = pos[FLOW[i]], b = pos[FLOW[i + 1]];
        const d = layoutKey === "wide"
          ? `M${a[0] + L.w} ${a[1] + L.h / 2} H${b[0]}`
          : `M${a[0] + L.w / 2} ${a[1] + L.h} V${b[1]}`;
        el("path", { d, class: "edge prod", style: `opacity:${mix}` }, gEdges);
      }
      const [fx, fy, fw, fh] = L.frame;
      el("rect", { x: fx, y: fy, width: fw, height: fh, class: "frame-rect", style: `opacity:${mix}` }, gFrame);
      const t = el("text", { x: fx + 16, y: fy + 22, class: "frame-label", style: `opacity:${mix}` }, gFrame);
      t.textContent = "YOUR CLOUD · YOUR KEYS · YOUR CODE";
    }
  }

  function layout() {
    const k = svg.clientWidth < 620 ? "narrow" : "wide";
    if (k === layoutKey) return;
    layoutKey = k; L = LAYOUTS[k];
    svg.setAttribute("viewBox", `0 0 ${L.vb[0]} ${L.vb[1]}`);
    svg.style.maxHeight = k === "wide" ? "300px" : "none";
    build();
    for (const n of NODES) pos[n.id] = target(n, state);
    labels(); clearTokens(); render();
  }

  // ---------- outcomes ----------
  const outs = [...sec.querySelectorAll(".outcomes li")];
  function paintOutcomes() {
    const k = state;
    for (const li of outs) {
      li.innerHTML = "";
      const b = document.createElement("b");
      const i = document.createElement("i"); i.textContent = k === "after" ? "✓" : "!";
      b.append(i, li.dataset[k]);
      const s = document.createElement("span"); s.textContent = li.dataset[k + "Sub"];
      li.append(b, s);
    }
  }

  // ---------- state ----------
  let anim, touched = false;
  function setState(next, user) {
    if (user) touched = true;
    if (next === state) return;
    state = next; sec.dataset.state = next;
    sec.querySelectorAll(".toggle button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.set === next)));
    labels(); paintOutcomes(); clearTokens();
    const from = {}, to = {};
    for (const n of NODES) { from[n.id] = pos[n.id].slice(); to[n.id] = target(n, next); }
    const m0 = mix, m1 = next === "after" ? 1 : 0;
    if (reduce) { Object.assign(pos, to); mix = m1; render(); return; }
    const t0 = performance.now(), dur = 900;
    const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    cancelAnimationFrame(anim);
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur), e = ease(t);
      for (const id in to) pos[id] = from[id].map((v, k) => v + (to[id][k] - v) * e);
      mix = m0 + (m1 - m0) * e; render();
      if (t < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }

  // ---------- tokens: applications moving through ----------
  const tokens = []; let n = 0, last = 0, running = false, prev = 0;
  function clearTokens() { tokens.length = 0; gTokens.textContent = ""; }
  function spawn() {
    n++;
    const after = state === "after";
    const path = after ? FLOW : WALKS[n % WALKS.length];
    tokens.push({ path, seg: 0, t: 0, hold: after && n % 4 === 0 ? 900 : 0, el: el("circle", { r: 5, class: "token" }, gTokens) });
  }
  function tick(now) {
    if (!running) return;
    const dt = Math.min(50, now - (prev || now)); prev = now;
    if (now - last > 1100 && tokens.length < 6) { spawn(); last = now; }
    for (let i = tokens.length - 1; i >= 0; i--) {
      const k = tokens[i], a = k.path[k.seg], b = k.path[k.seg + 1];
      if (!b) { k.el.remove(); tokens.splice(i, 1); continue; }
      if (state === "after" && a === "inbox" && k.hold > 0 && k.t === 0) {
        k.hold -= dt; k.el.classList.toggle("held", k.hold > 0);
      } else {
        k.t += dt / (state === "after" ? 700 : 1000);
      }
      if (k.t >= 1) {
        k.t = 0; k.seg++;
        if (state === "before" && BEFORE_EDGES.some((e) => e[0] === a && e[1] === b && e[2])) k.dying = 500;
        if (k.seg >= k.path.length - 1 && !k.dying) { k.el.remove(); tokens.splice(i, 1); continue; }
      }
      if (k.dying !== undefined) {
        k.el.classList.add("lost"); k.dying -= dt; k.el.style.opacity = Math.max(0, k.dying / 500);
        if (k.dying <= 0) { k.el.remove(); tokens.splice(i, 1); continue; }
      }
      const nb = k.path[k.seg + 1] || a;
      const [x1, y1] = edgePoint(a, nb), [x2, y2] = edgePoint(nb, a);
      k.el.setAttribute("cx", (x1 + (x2 - x1) * k.t).toFixed(1));
      k.el.setAttribute("cy", (y1 + (y2 - y1) * k.t).toFixed(1));
    }
    requestAnimationFrame(tick);
  }
  const start = () => { if (!running && !reduce) { running = true; prev = 0; requestAnimationFrame(tick); } };

  // ---------- wire ----------
  sec.querySelectorAll(".toggle button").forEach((b) => b.addEventListener("click", () => setState(b.dataset.set, true)));
  layout(); paintOutcomes();
  addEventListener("resize", layout);

  let autoTimer;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      start();
      if (!touched && !autoTimer) autoTimer = setTimeout(() => { if (!touched) setState("after"); }, 3200);
    } else running = false;
  }, { threshold: 0.35 }).observe(sec);
  document.addEventListener("visibilitychange", () => { if (document.hidden) running = false; });
})();
