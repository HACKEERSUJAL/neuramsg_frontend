# NeuraMsg website: motion spec

Personality: **chatty and snappy**. Things arrive like messages: quick, with a small pop when they land. Nothing floats.
Tokens: `design-system.md §5`. Library: **Motion** (`motion/react`: `useScroll`, `useTransform`, `useInView`) for the
2 scrubbed acts and the sequences; plain CSS transitions for hover and press. No smooth-scroll library (native scroll
stays fast on low-end Android, which is the audience's main device).

Global rules
- Only `transform`, `opacity` and `clip-path` are animated. No layout properties.
- Every M-n has a reduced-motion fallback via `useReducedMotion()` plus the global CSS override.
- Reveals fire **once** (`once: true`) at 25–35% in view. Nothing re-animates on scroll-up.
- Scroll-linked values use `useScroll({ target, offset })` + `useTransform`, never scroll event listeners.
- Budget: animation JS shipped only to sections that use it (client components are leaves; sections stay server components).
- Test on a mid-range Android (Chrome, 4× CPU throttle in DevTools) at 60fps before shipping.

| ID | Where | Trigger | What moves | Duration / ease | Reduced motion |
|---|---|---|---|---|---|
| **M-1** | Hero headline | Page load (after fonts load, max 300ms wait) | Each of 3 lines: `clip-path: inset(0 0 100% 0)` → `inset(0)` + `y: 30% → 0` | 420ms `--ease-out`, stagger 80ms | Text visible immediately |
| **M-2** | Hero phone chat | Load + 400ms; loops while in view; pauses when the tab is hidden or the phone is offscreen | Sequence: offer bubble lands (pop) → ticks ✓ → ✓✓ → blue → "typing…" dots 900ms → customer reply "Check price" → bot reply with a list card → notification card slides in from the left | Bubbles 240ms `--ease-pop`; gaps 600–900ms; full loop ≈ 9s, then a 3s hold and reset by fading the stack (200ms) | Final composed state, static |
| **M-3** | Industry marquee | Always | `translateX(0 → -50%)` on a duplicated track | 40s linear infinite; pauses on hover and focus-within | Static wrapped chips |
| **M-4** | Problem sticky stack (desktop) | Scroll-linked, per card | When card n+1 covers card n: card n `scale 1 → .96`, `opacity 1 → .7` | Mapped to progress, no easing beyond linear mapping | Cards in normal flow |
| **M-5** | **Peak broadcast** (desktop ≥ 1024) | Scroll-linked across a 250vh section, stage sticky | See `page-specs.md §4` timeline. Implementation: one `scrollYProgress`; each element reads its own sub-range via `useTransform(progress, [a, b], [from, to])`. Rows: `x`, `y`, `scale`, `opacity`. Mapping lines: SVG `pathLength 0 → 1`. Ticks: opacity swaps per tick state. | Linear mapping; each sub-range is short (≤ 12% of progress) so items still feel snappy | Static final frame + captions list |
| **M-6** | Generic reveal (problem cards on mobile, pricing, mobile broadcast steps) | In view 30%, once | `y: 16px → 0`, `opacity 0 → 1` | 240ms `--ease-out`; stagger 60ms within a group | Opacity only, 1ms |
| **M-7** | How-it-works steps | In view 30%, once | Steps reveal (M-6) in order; the dashed connector `pathLength 0 → 1` between each | 240ms per step, 160ms path segments | Steps and path visible |
| **M-8** | Feature row parallax | Scroll-linked while the row is in the viewport | Back photo `y: +20 → -20px`; front vignette `y: +40 → -40px` | Linear mapping | No movement |
| **M-9** | Product tour tab change | Click, keyboard or 6s auto-advance | Outgoing screen `opacity → 0, x → -12px` (160ms `--ease-in`); incoming `opacity 0 → 1, x 12 → 0` (240ms `--ease-out`); tab underline/background slides (layoutId) 240ms `--ease-in-out` | as listed | Instant swap |
| **M-10** | Use-case horizontal pan (desktop ≥ 1280) | Scroll-linked across 200vh | Track `x: 0 → -(trackWidth - viewportWidth + pad)` | Linear | Normal grid |
| **M-11** | Closing band | In view 25%, once | `clip-path: inset(6% 4% round 24px)` → `inset(0 round 0)` | 420ms `--ease-out` | Full-bleed, static |
| **M-12** | Buttons | Hover and press | Hover: bg colour 160ms; WhatsApp glyph `x +2px`. Press: `scale(.97)` 100ms | `--ease-out` | Colour change only |
| **M-13** | Header | Scroll past 8px | Border and backdrop blur fade in (opacity of a pseudo-element) | 160ms | Same (no movement) |
| **M-14** | FAQ | Toggle | + icon `rotate 0 → 45deg`; the answer reveals by native `<details>` (no height animation, to keep it robust) | 160ms `--ease-out` | Icon swap without rotation |
| **M-15** | Floating WhatsApp button | Scroll past 600px; hidden when the closing band is in view | `scale .8 → 1`, `opacity 0 → 1` | 240ms `--ease-pop` | Opacity only |
