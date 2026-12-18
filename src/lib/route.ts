// Build-time geometry for the hero "re-route" diagram.
// Every edge is three cubic segments in both states (tangled and routed),
// so the client can interpolate control points one to one.

export type Layout = 'wide' | 'tall';
type P = [number, number];

interface Cfg {
  w: number;
  h: number;
  srcU: number;
  bendA: number;
  bendB: number;
  mainV: number;
  stations: number[];
  sources: number[];
  vertical: boolean;
  cols: number;
  rows: number;
  jitter: [number, number];
  seed: number;
}

const CFG: Record<Layout, Cfg> = {
  wide: {
    w: 880, h: 580, srcU: 60, bendA: 128, bendB: 248, mainV: 300,
    stations: [320, 420, 520, 620, 720, 820],
    sources: [74, 164, 254, 346, 436, 526],
    vertical: false, cols: 4, rows: 3, jitter: [46, 34], seed: 7,
  },
  tall: {
    w: 360, h: 480, srcU: 50, bendA: 92, bendB: 168, mainV: 180,
    stations: [200, 248, 296, 344, 392, 440],
    sources: [46, 136, 226, 316],
    vertical: true, cols: 2, rows: 5, jitter: [26, 22], seed: 11,
  },
};

const SOURCES = [
  { id: 'email', label: 'Email inbox', short: 'Email', fault: 'manual', ok: 'parsed' },
  { id: 'sheet', label: 'Spreadsheet', short: 'Sheets', fault: 're-keyed', ok: 'synced' },
  { id: 'core', label: 'Core (.NET)', short: 'Core', fault: 'no API', ok: 'connected' },
  { id: 'portal', label: 'Client portal', short: 'Portal', fault: '', ok: '' },
  { id: 'kyc', label: 'KYC vendor', short: 'KYC', fault: '', ok: '' },
  { id: 'crm', label: 'CRM', short: 'CRM', fault: '', ok: '' },
];

const STATIONS = [
  { id: 'intake', label: 'Intake', fault: '', ok: '' },
  { id: 'extract', label: 'AI extraction', fault: '', ok: '' },
  { id: 'check', label: 'Policy check', fault: '', ok: '' },
  { id: 'review', label: 'Human review', fault: 'in chat', ok: 'signed' },
  { id: 'decision', label: 'Decision', fault: '', ok: '' },
  { id: 'audit', label: 'Audit log', fault: 'missing', ok: 'complete' },
];

const CHAOS: [string, string][] = [
  ['email', 'review'],
  ['sheet', 'decision'],
  ['review', 'intake'],
  ['core', 'check'],
  ['decision', 'extract'],
  ['audit', 'intake'],
  ['portal', 'review'],
  ['kyc', 'decision'],
  ['crm', 'check'],
  ['sheet', 'audit'],
  ['email', 'extract'],
  ['core', 'review'],
];

export const TIMES = ['09:12:04', '09:12:19', '09:12:21', '09:31:47', '09:31:52', '09:31:52'];

export interface RouteNode {
  id: string;
  kind: 'source' | 'station';
  label: string;
  fault: string;
  ok: string;
  a: P;
  b: P;
  lx: number;
  ly: number;
  anchor: 'start' | 'middle' | 'end';
  tx: number;
  ty: number;
  tanchor: 'start' | 'middle' | 'end';
  time?: string;
}

export interface RouteEdge {
  id: string;
  kind: 'feed' | 'main' | 'chaos';
  from: string;
  to: string;
  a: number[];
  b: number[];
}

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const lerp = (p: P, q: P, k: number): P => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
const straight = (p: P, q: P): P[] => [lerp(p, q, 1 / 3), lerp(p, q, 2 / 3), q];

export function buildRoute(layout: Layout) {
  const c = CFG[layout];
  const at = (u: number, v: number): P => (c.vertical ? [v, u] : [u, v]);
  const rand = rng(c.seed);

  const srcDefs = SOURCES.slice(0, c.sources.length);

  // Tangled positions: a shuffled, jittered grid so labels stay legible.
  const cells: P[] = [];
  const cw = c.w / c.cols;
  const ch = c.h / c.rows;
  for (let r = 0; r < c.rows; r++) for (let k = 0; k < c.cols; k++) cells.push([cw * (k + 0.5), ch * (r + 0.5)]);
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  const jit = (p: P): P => [p[0] + (rand() * 2 - 1) * c.jitter[0], p[1] + (rand() * 2 - 1) * c.jitter[1]];

  const nodes: RouteNode[] = [];
  srcDefs.forEach((s, i) => {
    const b = at(c.srcU, c.sources[i]);
    nodes.push({
      id: s.id, kind: 'source', label: c.vertical ? s.short : s.label, fault: s.fault, ok: s.ok,
      a: jit(cells[nodes.length]), b,
      lx: c.vertical ? 0 : -6, ly: -16, anchor: c.vertical ? 'middle' : 'start',
      tx: 0, ty: 0, tanchor: 'start',
    });
  });
  STATIONS.forEach((s, i) => {
    const b = at(c.stations[i], c.mainV);
    const above = i % 2 === 0;
    nodes.push({
      id: s.id, kind: 'station', label: s.label, fault: s.fault, ok: s.ok,
      a: jit(cells[nodes.length]), b,
      lx: c.vertical ? 20 : 0, ly: c.vertical ? 4 : above ? -18 : 28, anchor: c.vertical ? 'start' : 'middle',
      tx: c.vertical ? -20 : 0, ty: c.vertical ? 4 : above ? -36 : 46, tanchor: c.vertical ? 'end' : 'middle',
      time: TIMES[i],
    });
  });

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const stationIndex = (id: string) => STATIONS.findIndex((s) => s.id === id);
  const sourceIndex = (id: string) => srcDefs.findIndex((s) => s.id === id);

  const routed = (from: string, to: string, off = 0): P[] => {
    const tU = c.stations[stationIndex(to)];
    const si = sourceIndex(from);
    if (si >= 0) {
      const sv = c.sources[si];
      const p0 = at(c.srcU, sv);
      const p1 = at(c.bendA, sv);
      const p2 = at(c.bendB, c.mainV + off);
      const mid = (c.bendA + c.bendB) / 2;
      return [p0, ...straight(p0, p1), at(mid, sv), at(mid, c.mainV + off), p2, ...straight(p2, at(tU, c.mainV))];
    }
    const fU = c.stations[stationIndex(from)];
    const p0 = at(fU, c.mainV);
    const p3 = at(tU, c.mainV);
    const q1 = lerp(p0, p3, 1 / 3);
    const q2 = lerp(p0, p3, 2 / 3);
    return [p0, ...straight(p0, q1), ...straight(q1, q2), ...straight(q2, p3)];
  };

  const tangled = (from: string, to: string): P[] => {
    const A = byId[from].a;
    const B = byId[to].a;
    const pad = 30;
    const way = (): P => [pad + rand() * (c.w - pad * 2), pad + rand() * (c.h - pad * 2)];
    const W1 = way();
    const W2 = way();
    const handle = (): P => {
      const ang = rand() * Math.PI * 2;
      const len = (c.vertical ? 50 : 80) + rand() * (c.vertical ? 70 : 120);
      return [Math.cos(ang) * len, Math.sin(ang) * len];
    };
    const pts = [A, W1, W2, B];
    const hs = pts.map(handle);
    const out: P[] = [A];
    for (let k = 0; k < 3; k++) {
      const p = pts[k];
      const q = pts[k + 1];
      out.push([p[0] + hs[k][0], p[1] + hs[k][1]], [q[0] - hs[k + 1][0], q[1] - hs[k + 1][1]], q);
    }
    return out;
  };

  const flat = (pts: P[]) => pts.flatMap((p) => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]);

  const edges: RouteEdge[] = [];
  srcDefs.forEach((s, i) => {
    const off = (i - (srcDefs.length - 1) / 2) * 2.2;
    edges.push({ id: `feed-${s.id}`, kind: 'feed', from: s.id, to: 'intake', a: flat(tangled(s.id, 'intake')), b: flat(routed(s.id, 'intake', off)) });
  });
  for (let i = 0; i < STATIONS.length - 1; i++) {
    const f = STATIONS[i].id;
    const t = STATIONS[i + 1].id;
    edges.push({ id: `main-${f}`, kind: 'main', from: f, to: t, a: flat(tangled(f, t)), b: flat(routed(f, t)) });
  }
  CHAOS.filter(([f, t]) => byId[f] && byId[t]).forEach(([f, t]) => {
    edges.push({ id: `chaos-${f}-${t}`, kind: 'chaos', from: f, to: t, a: flat(tangled(f, t)), b: flat(routed(f, t)) });
  });

  // Draw order: chaos below, then feeds, then the main route on top.
  const order = { chaos: 0, feed: 1, main: 2 } as const;
  edges.sort((x, y) => order[x.kind] - order[y.kind]);

  const mainStart = at(c.stations[0], c.mainV);
  const mainEnd = at(c.stations[c.stations.length - 1], c.mainV);

  return { w: c.w, h: c.h, nodes, edges, mainStart, mainEnd, vertical: c.vertical };
}

export function pathD(n: number[]) {
  const f = (i: number) => `${n[i]} ${n[i + 1]}`;
  return `M${f(0)}C${f(2)} ${f(4)} ${f(6)}C${f(8)} ${f(10)} ${f(12)}C${f(14)} ${f(16)} ${f(18)}`;
}
