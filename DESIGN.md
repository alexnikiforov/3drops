# DESIGN.md · 3drops

Direction drafted by the agent from the owner's brief ("editorial, confident"), approved 2026-12-16. Edit freely.

Dial: ENERGY 2 / RHYTHM 3 / MOTION 1

## Identity

A fixed-scope engagement memo, not a startup landing page. The site reads like a document two senior people would sign: numbered sections, ruled lines, plain facts, one decision per screen.

Audience: COO, CTO, VP Product and funded founders in regulated B2B (FinTech, lending, logistics, PropTech, HealthTech). They distrust agencies and hype; they trust specifics.

## Motif

- **Section marks in the margin.** Every section opens on a full-width ink rule with `§01`…`§09` and a plain label in the left margin column.
- **Ruled lines, not boxes.** Content is grouped by hairlines and whitespace. Boxes are used only for the recommended sprint, the toggle frame and the modal.
- **Big serif numerals.** Sprint and case indices, outcome figures and booking steps are set large in the display serif.

## Palette

| Role | Value | Use |
|---|---|---|
| Paper | `#F8F7F4` | page background |
| Ink | `#141619` / `#525866` / `#5D6271` | text, rules |
| Line | `#E6E4DF` | hairlines |
| Obsidian | `#121417`, text `#F3F4F6` / `#9CA3AF` | the before/after section and the closing call |
| Cobalt (the one accent) | `#1E40AF`, hover `#1E3A8A` | primary action, "6 weeks", recommended sprint |
| Risk / success | `#B91C1C` on `#FEF2F2`; `#10B981` | before/after states only |

## Typography

- **Newsreader** (display serif, 400–600): headings and numerals. An editorial newspaper voice that says "considered", which suits a principal-led firm better than a geometric startup sans.
- **IBM Plex Sans** (body, 16–18px, 1.6): designed for enterprise and engineering documentation, which is what our buyers read all day.
- **IBM Plex Mono** (labels only): section marks, terms, prices, indices. Never paragraphs or navigation. Sentence case, no wide tracking.

## Shape and depth

- Radius scale: 0 (sections, rules), 2px (tags, small controls), 6px (buttons, toggle, recommended sprint), 10px (modal).
- No decorative shadows. The modal is the only elevated surface.
- Blur only on the sticky header and the modal backdrop.

## Motion

Hover and pressed states, the before/after state change, the accordion. Nothing loops, nothing animates on scroll.

## Composition by section (RHYTHM 3)

1. Hero: left-aligned headline over the full width, lede and facts underneath in two columns.
2. Credibility: four equal columns between vertical rules.
3. Before/after: centred, dark, the one interactive diagram.
4. Principals: a two-column spread split by a vertical rule, portrait over text, no cards.
5. Sprints: a rate card, one row per sprint, read top to bottom.
6. Track record: three newspaper columns led by a large outcome figure.
7. How we work: a 2×2 list beside the section title.
8. FAQ: title column and accordion.
9. Closing call: dark, left-aligned headline with the action on the right.
