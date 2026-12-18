# 3drops · Design direction v5 "Re-route"

## Idea
One domain rule becomes the whole visual system: a workflow is a set of routes between systems.
The hero shows a tangled process (inbox, spreadsheet, core, KYC, portal, CRM wired into six stations in no order).
Scrolling re-routes it: nodes slide into lanes, fault tags (orange) turn into verified tags (green), and an audit
trace runs along the main route, stamping a time at every station. The closing section and the OG card show the
final, fully routed state.

Everything else uses the same three states:
- **Fault** `#FF6A2B`: outlined orange node. Problems, what a workflow replaces, what we turn down.
- **Neutral** text and lines: systems and structure.
- **Verified** `#3DDC97`: filled green node. Measurements, steps done, primary actions.

## Dial
ENERGY 3 · RHYTHM 3 · MOTION 3 (one scroll-scrubbed scene, nothing else moves on its own).

## Type
- **Hubot Sans Variable** (display and text). An engineered grotesk with a real `wdth` axis (75 to 125%). The word
  "re-routed." starts condensed (tangled) and widens to 100% as the diagram resolves, so the type tells the story too.
  Mechanical and technical without being Geist, Inter or a pixel font.
- **Martian Mono Variable** (labels, metrics, diagram). Wide, square monospace that reads like a system log and pairs
  with Hubot's geometry. Sentence case only, no wide tracking.
- Loaded: Hubot `wdth` latin (93 KB, preloaded) + Martian `wght` latin (23.5 KB). Other subsets load only on demand.

## Palette (graphite, not black)
bg `#101312` · bg-2 `#151917` · surface `#1A1F1D` · lines `#2C3330` / `#3A423F` · text `#ECEFF0` / `#A3ACA7` / `#8A938E`
· pricing sheet `#ECEEEA` with ink `#101312` · focus `#FFD23F`.

## Shape
Square nodes with 2 to 3px radius, 6px buttons, 12px cards. No pills, no shadows, no gradients, no orbs.

## Motion
- Hero: 260vh track with a sticky stage. `src/scripts/route.ts` interpolates build-time cubic paths
  (`src/lib/route.ts`) from scroll position with rAF. No timers, no loops, no library.
- Desktop layout: horizontal lanes. Below 1024px: vertical lanes (4 sources, 6 stations).
- Sections: `animation-timeline: view()` reveals inside `@supports`; the H1 is never animated in.
- `prefers-reduced-motion`: the hero renders in its final routed state, no pinning, no reveals.

## Rules
No em dashes, no decorative arrows, no uppercase tracked labels, no ambient animation, no purple, no fake numbers.
