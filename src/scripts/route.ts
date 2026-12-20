// Hero diagram: three states (as-is, re-routed, traced) shown as auto-advancing slides.
// The active step's progress bar is a CSS animation; its `animationend` advances the slide,
// so pausing is just `animation-play-state`. The diagram tweens between states with rAF.

type Pt = [number, number];
type Data = { e: [number[], number[]][]; n: [Pt, Pt][]; s: Pt; t: Pt };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Position on the 0..1 timeline for each state.
const STOPS = [0, 0.56, 1];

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

  return (p: number) => {
    const m = ease(seg(p, 0, 0.5));
    edges.forEach((el, i) => {
      const [a, b] = data.e[i];
      el.setAttribute('d', d(a, b, m));
    });
    nodes.forEach((el, i) => {
      const [a, b] = data.n[i];
      el.setAttribute('transform', `translate(${(a[0] + (b[0] - a[0]) * m).toFixed(1)} ${(a[1] + (b[1] - a[1]) * m).toFixed(1)})`);
    });
    faults.forEach((el) => (el.style.opacity = String(1 - seg(p, 0.1, 0.3))));
    oks.forEach((el) => (el.style.opacity = String(seg(p, 0.36, 0.52))));
    svg.classList.toggle('is-routed', p > 0.3);

    const run = seg(p, STOPS[1] + 0.04, 1);
    trace.style.strokeDashoffset = String(1 - run);
    const x = data.s[0] + (data.t[0] - data.s[0]) * run;
    const y = data.s[1] + (data.t[1] - data.s[1]) * run;
    token.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    token.style.opacity = String(seg(p, STOPS[1], STOPS[1] + 0.04));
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
  const steps = Array.from(hero.querySelectorAll<HTMLButtonElement>('[data-step]'));
  const counter = hero.querySelector<HTMLElement>('[data-step-count]');
  const caption = hero.querySelector<HTMLElement>('[data-step-caption]');
  const toggle = hero.querySelector<HTMLButtonElement>('[data-play]');
  const renders = Array.from(hero.querySelectorAll<SVGSVGElement>('svg[data-route]')).map(setup);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let pos = 0;
  let current = 0;
  let raf = 0;
  let userPaused = false;
  let hovered = false;
  let visible = true;

  const paint = (p: number) => {
    pos = p;
    renders.forEach((r) => r(p));
  };

  const tween = (to: number) => {
    cancelAnimationFrame(raf);
    const from = pos;
    // Going back to the start is a quick rewind; forward steps take their time.
    const dur = reduce ? 0 : to < from ? 900 : to === 1 ? 1600 : 1400;
    if (!dur) return paint(to);
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = clamp((now - t0) / dur);
      paint(from + (to - from) * (to < from ? ease(k) : to === 1 ? k : ease(k)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };

  const syncPaused = () => {
    const paused = userPaused || hovered || !visible;
    hero.toggleAttribute('data-paused', paused);
  };

  const go = (i: number) => {
    current = (i + steps.length) % steps.length;
    steps.forEach((s, j) => {
      s.toggleAttribute('data-active', j === current);
      s.setAttribute('aria-pressed', String(j === current));
    });
    if (counter) counter.textContent = String(current + 1).padStart(2, '0');
    if (caption) caption.textContent = steps[current].dataset.d ?? '';
    tween(STOPS[current]);
  };

  steps.forEach((s, i) => {
    s.addEventListener('click', () => go(i));
    s.querySelector('.step-fill')?.addEventListener('animationend', () => go(current + 1));
  });

  if (reduce) {
    hero.dataset.static = '';
    userPaused = true;
    toggle?.setAttribute('hidden', '');
    syncPaused();
    go(0);
    return;
  }

  toggle?.addEventListener('click', () => {
    userPaused = !userPaused;
    toggle.setAttribute('aria-pressed', String(userPaused));
    toggle.setAttribute('aria-label', userPaused ? 'Play diagram' : 'Pause diagram');
    syncPaused();
  });
  const stage = hero.querySelector<HTMLElement>('[data-stage]') ?? hero;
  stage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovered = true; syncPaused(); } });
  stage.addEventListener('pointerleave', () => { hovered = false; syncPaused(); });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPaused();
  }, { threshold: 0.35 }).observe(hero);
  document.addEventListener('visibilitychange', () => {
    visible = document.visibilityState === 'visible';
    syncPaused();
  });

  syncPaused();
  hero.dataset.ready = '';
  go(0);
}
