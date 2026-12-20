// Build-time geometry for the hero workflow diagram.
// State A is the as-is process: mostly orderly, with a few familiar seams
// (manual intake, re-keying, a core without an API, approvals in chat, no audit log).
// State B is the same process re-routed onto one path.
// Every edge is three cubic segments in both states, so the client can interpolate one to one.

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
  /** As-is cross-axis offsets per station: small misalignments and the review detour. */
  drift: number[];
  stub: number;
}

const CFG: Record<Layout, Cfg> = {
  wide: {
    w: 880, h: 500, srcU: 60, bendA: 176, bendB: 282, mainV: 250,
    stations: [320, 420, 520, 620, 720, 820],
    sources: [100, 200, 300, 400],
    vertical: false,
    drift: [0, 8, -6, 104, 6, 0],
    stub: 150,
  },
  tall: {
    w: 360, h: 500, srcU: 60, bendA: 96, bendB: 170, mainV: 180,
    stations: [210, 258, 306, 354, 402, 450],
    sources: [46, 136, 226, 316],
    vertical: true,
    drift: [0, 12, -10, -78, 8, 0],
    stub: 104,
  },
};

const SOURCES = [
  { id: 'email', label: 'Email inbox', short: 'Email', fault: 'manual', ok: 'parsed' },
  { id: 'sheet', label: 'Spreadsheet', short: 'Sheets', fault: 're-keyed', ok: 'synced' },
  { id: 'core', label: 'Core (.NET)', short: 'Core', fault: 'no API', ok: 'connected' },
  { id: 'portal', label: 'Client portal', short: 'Portal', fault: '', ok: '' },
];

const STATIONS = [
  { id: 'intake', label: 'Intake', fault: '', ok: '' },
  { id: 'extract', label: 'AI extraction', fault: '', ok: '' },
  { id: 'check', label: 'Policy check', fault: '', ok: '' },
  { id: 'review', label: 'Human review', fault: 'in chat', ok: 'signed' },
  { id: 'decision', label: 'Decision', fault: '', ok: '' },
  { id: 'audit', label: 'Audit log', fault: 'missing', ok: 'complete' },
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
  kind: 'feed' | 'main';
  /** Drawn dashed in the as-is state: a manual or missing link. */
  dash: boolean;
  a: number[];
  b: number[];
}

const lerp = (p: P, q: P, k: number): P => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
const straight = (p: P, q: P): P[] => [lerp(p, q, 1 / 3), lerp(p, q, 2 / 3), q];
const poly = (a: P, b: P, c: P, d: P): P[] => [a, ...straight(a, b), ...straight(b, c), ...straight(c, d)];

export function buildRoute(layout: Layout) {
  const c = CFG[layout];
  const at = (u: number, v: number): P => (c.vertical ? [v, u] : [u, v]);

  const nodes: RouteNode[] = [];
  SOURCES.forEach((s, i) => {
    const p = at(c.srcU, c.sources[i]);
    nodes.push({
      id: s.id, kind: 'source', label: c.vertical ? s.short : s.label, fault: s.fault, ok: s.ok,
      a: p, b: p,
      lx: c.vertical ? 0 : -6, ly: c.vertical ? -34 : -16, anchor: c.vertical ? 'middle' : 'start',
      tx: c.vertical ? 0 : -6, ty: c.vertical ? -14 : 26, tanchor: c.vertical ? 'middle' : 'start',
    });
  });
  STATIONS.forEach((s, i) => {
    const above = i % 2 === 0;
    nodes.push({
      id: s.id, kind: 'station', label: s.label, fault: s.fault, ok: s.ok,
      a: at(c.stations[i], c.mainV + c.drift[i]), b: at(c.stations[i], c.mainV),
      lx: c.vertical ? 20 : 0, ly: c.vertical ? 4 : above ? -18 : 28, anchor: c.vertical ? 'start' : 'middle',
      tx: c.vertical ? -20 : 0, ty: c.vertical ? 4 : above ? -36 : 46, tanchor: c.vertical ? 'end' : 'middle',
      time: TIMES[i],
    });
  });

  const flat = (pts: P[]) => pts.flatMap((p) => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]);
  const intakeU = c.stations[0];

  const feed = (sv: number, off: number): P[] => {
    const p0 = at(c.srcU, sv);
    const p1 = at(c.bendA, sv);
    const p2 = at(c.bendB, c.mainV + off);
    const mid = (c.bendA + c.bendB) / 2;
    return [p0, ...straight(p0, p1), at(mid, sv), at(mid, c.mainV + off), p2, ...straight(p2, at(intakeU, c.mainV))];
  };

  const edges: RouteEdge[] = [];
  SOURCES.forEach((s, i) => {
    const sv = c.sources[i];
    const off = (i - (SOURCES.length - 1) / 2) * 2.2;
    const b = feed(sv, off);
    // The core has no API: its link stops short of the process.
    const a = s.id === 'core'
      ? poly(at(c.srcU, sv), at(c.srcU + (c.stub - c.srcU) / 3, sv), at(c.srcU + ((c.stub - c.srcU) * 2) / 3, sv), at(c.stub, sv))
      : b;
    edges.push({ id: `feed-${s.id}`, kind: 'feed', dash: !!s.fault, a: flat(a), b: flat(b) });
  });

  for (let i = 0; i < STATIONS.length - 1; i++) {
    const pu = c.stations[i];
    const qu = c.stations[i + 1];
    const pv = c.mainV + c.drift[i];
    const qv = c.mainV + c.drift[i + 1];
    const mu = (pu + qu) / 2;
    const a = poly(at(pu, pv), at(mu, pv), at(mu, qv), at(qu, qv));
    const b = poly(at(pu, c.mainV), at(mu, c.mainV), at(mu, c.mainV), at(qu, c.mainV));
    edges.push({ id: `main-${STATIONS[i].id}`, kind: 'main', dash: STATIONS[i + 1].id === 'audit', a: flat(a), b: flat(b) });
  }

  const mainStart = at(c.stations[0], c.mainV);
  const mainEnd = at(c.stations[c.stations.length - 1], c.mainV);

  return { w: c.w, h: c.h, nodes, edges, mainStart, mainEnd, vertical: c.vertical };
}

export function pathD(n: number[]) {
  const f = (i: number) => `${n[i]} ${n[i + 1]}`;
  return `M${f(0)}C${f(2)} ${f(4)} ${f(6)}C${f(8)} ${f(10)} ${f(12)}C${f(14)} ${f(16)} ${f(18)}`;
}
