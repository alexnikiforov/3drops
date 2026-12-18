// Scrubs the hero diagram from tangled to routed with scroll position.
// No timers and no loops: it renders only when the scroll position changes.

type Pt = [number, number];
type Data = { e: [number[], number[], number][]; n: [Pt, Pt][]; s: Pt; t: Pt };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function d(a: number[], b: number[], k: number) {
  const v = (i: number) => (a[i] + (b[i] - a[i]) * k).toFixed(1);
  const f = (i: number) => `${v(i)} ${v(i + 1)}`;
  return `M${f(0)}C${f(2)} ${f(4)} ${f(6)}C${f(8)} ${f(10)} ${f(12)}C${f(14)} ${f(16)} ${f(18)}`;
}

function setup(svg: SVGSVGElement) {
  const data = JSON.parse(svg.dataset.points!) as Data;
  const edges = Array.from(svg.querySelectorAll<SVGPathElement>('.edge'));
  const nodes = Array.from(svg.querySelectorAll<SVGGElement>('.node'));
  const faults = Array.from(svg.querySelectorAll<SVGTextElement>('.tag-fault'));
  const oks = Array.from(svg.querySelectorAll<SVGTextElement>('.tag-ok'));
  const traces = Array.from(svg.querySelectorAll<SVGTextElement>('.tag-trace'));
  const trace = svg.querySelector<SVGLineElement>('.trace')!;
  const token = svg.querySelector<SVGRectElement>('.token')!;
  const stations = nodes.filter((n) => n.classList.contains('node-station'));
  const stationPos = data.n.slice(data.n.length - stations.length).map(([, b]) => b);
  const span = Math.hypot(data.t[0] - data.s[0], data.t[1] - data.s[1]) || 1;

  let last = -1;
  return (p: number) => {
    if (Math.abs(p - last) < 0.0005) return;
    last = p;
    const m = ease(seg(p, 0.04, 0.55));
    edges.forEach((el, i) => {
      const [a, b, chaos] = data.e[i];
      el.setAttribute('d', d(a, b, m));
      el.style.opacity = chaos ? String(0.35 * (1 - seg(p, 0.2, 0.5))) : String(0.55 - 0.15 * m);
    });
    nodes.forEach((el, i) => {
      const [a, b] = data.n[i];
      el.setAttribute('transform', `translate(${(a[0] + (b[0] - a[0]) * m).toFixed(1)} ${(a[1] + (b[1] - a[1]) * m).toFixed(1)})`);
    });
    const fault = 1 - seg(p, 0.3, 0.45);
    faults.forEach((el) => (el.style.opacity = String(fault)));
    oks.forEach((el) => (el.style.opacity = String(seg(p, 0.5, 0.6))));
    svg.classList.toggle('is-routed', p > 0.45);

    const run = ease(seg(p, 0.6, 0.92));
    trace.style.strokeDashoffset = String(1 - run);
    const x = data.s[0] + (data.t[0] - data.s[0]) * run;
    const y = data.s[1] + (data.t[1] - data.s[1]) * run;
    token.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    token.style.opacity = String(seg(p, 0.58, 0.62));
    traces.forEach((el, i) => {
      const sp = stationPos[i];
      const reached = Math.hypot(sp[0] - data.s[0], sp[1] - data.s[1]) / span;
      el.style.opacity = run > 0 && run + 0.001 >= reached ? '1' : '0';
    });
  };
}

export function initRoute() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const track = hero.querySelector<HTMLElement>('[data-track]')!;
  const word = hero.querySelector<HTMLElement>('.hero-rerouted');
  const steps = Array.from(hero.querySelectorAll<HTMLElement>('[data-step]'));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const renders = Array.from(hero.querySelectorAll<SVGSVGElement>('svg[data-route]')).map(setup);

  const paint = (p: number) => {
    renders.forEach((r) => r(p));
    if (word) word.style.fontStretch = `${75 + 25 * ease(seg(p, 0.04, 0.55))}%`;
    const step = p < 0.3 ? 0 : p < 0.6 ? 1 : 2;
    steps.forEach((s, i) => s.toggleAttribute('data-active', i === step));
  };

  if (reduce.matches) {
    hero.dataset.static = '';
    paint(1);
    return;
  }

  let queued = false;
  const progress = () => {
    const r = track.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    return total > 0 ? clamp(-r.top / total) : 0;
  };
  const frame = () => {
    queued = false;
    paint(progress());
  };
  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(frame);
  };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
  paint(progress());
}
