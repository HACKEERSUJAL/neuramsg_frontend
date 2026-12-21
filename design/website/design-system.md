# NeuraMsg website design system

Direction: **D, Reference blend** (`direction.md`). Built in Next.js + Tailwind v4: tokens live in `src/app/globals.css`
under `@theme`, so every value below becomes a Tailwind utility (`bg-paper`, `text-ink`, `rounded-card`...).

## 1. Colour

| Token | Hex | Use |
|---|---|---|
| `paper` | `#FAF8F4` | Page background |
| `paper-2` | `#F1EDE6` | Alternate section bg, card fills, input bg |
| `white` | `#FFFFFF` | Chat UI surfaces, elevated cards |
| `ink` | `#1E1A17` | Text, primary dark UI, outlines |
| `muted` | `#6B655D` | Secondary text on paper |
| `line` | `rgba(30,26,23,.12)` | Hairlines, card borders |
| `vermilion` | `#EF3D23` | Brand shapes, logo, peak scene, large headline accents |
| `vermilion-strong` | `#D4321A` | Primary button bg, text links on light bg, closing CTA band bg |
| `vermilion-bright` | `#FF5A3C` | Accent text on `night` |
| `night` | `#151210` | Dark sections (product tour, footer) |
| `night-2` | `#211C19` | Cards on night |
| `on-night-muted` | `#A69E94` | Secondary text on night |
| `marigold` | `#FFB020` | Tiny highlights only: "offer" tags, read-tick glow |
| `leaf` | `#1F8A5B` | Success states: delivered, connected |
| `tick-read` | `#2F80ED` | The read double-tick inside chat mockups only (a universal chat signal, used at icon size) |

**Contrast (WCAG 2.2, computed from relative luminance)**
| Pair | Ratio | Passes |
|---|---|---|
| ink on paper | ≈ 16.5:1 | AA body |
| muted on paper | ≈ 5.4:1 | AA body |
| muted on paper-2 | ≈ 5.0:1 | AA body |
| white on vermilion-strong (button) | ≈ 6.6:1 | AA body |
| vermilion-strong on paper (links) | ≈ 6.2:1 | AA body |
| vermilion on paper | ≈ 4.2:1 | **Large text / UI only** (≥ 24px or ≥ 18.66px bold). Never body copy. |
| white on vermilion | ≈ 4.4:1 | Large text only. (ink on vermilion is ≈ 3.9:1, which also fails for body text.) So the closing band uses `vermilion-strong`, where white passes at every size. |
| paper on night | ≈ 17:1 | AA body |
| on-night-muted on night | ≈ 7.0:1 | AA body |
| vermilion-bright on night | ≈ 6.0:1 | AA body |

**Rule:** vermilion is the *only* accent. One vermilion-filled element per viewport (the primary CTA), apart from
the peak scene and the closing band, where vermilion is the whole background.

## 2. Typography (2 families, both from Google Fonts via `next/font`, self-hosted, subset `latin`)
- **Archivo** (variable, axes `wdth` 62–125 and `wght` 100–900): display *and* text.
  - Display: uppercase, `font-variation-settings: "wdth" 78`, weight 800, tracking `-0.01em`, line-height `0.9`.
  - Text: normal width (`wdth` 100), weight 400 / 500 / 600.
- **JetBrains Mono** 400 / 500: eyebrows `(01) THE PROBLEM`, tags, step numbers, chat timestamps, metadata.

**Fluid scale**
| Token | Size | Line-height | Use |
|---|---|---|---|
| `display-xl` | `clamp(3.25rem, 11vw, 11rem)` | 0.88 | Hero headline only |
| `display-l` | `clamp(2.5rem, 6.5vw, 6rem)` | 0.9 | Section headlines (h2) |
| `display-m` | `clamp(1.875rem, 3.6vw, 3.5rem)` | 0.95 | Feature row headlines, CTA band |
| `title` | `clamp(1.25rem, 1.6vw, 1.5rem)` | 1.2 | Card titles (h3), normal width, weight 600, sentence case |
| `lead` | `clamp(1.125rem, 1.4vw, 1.375rem)` | 1.5 | Hero subhead, section intros |
| `body` | `1rem` (16px) | 1.6 | Body |
| `small` | `0.875rem` | 1.5 | Captions, microcopy |
| `mono` | `0.75rem`, uppercase, tracking `0.08em` | 1.4 | Eyebrows and tags |

Readable measure: body text max `62ch`; leads max `52ch`.

## 3. Space, grid, breakpoints
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- Section padding: `padding-block: clamp(72px, 10vw, 160px)`.
- Page gutter: `--pad: clamp(20px, 4vw, 64px)`.
- Container: max-width `1320px`; prose max `760px`.
- Grid: 12 columns, gap `clamp(16px, 2vw, 32px)`. Mobile: 4 columns.
- Breakpoints: `sm 360`, `md 768`, `lg 1280`, `xl 1920` (Tailwind: override defaults to these).

## 4. Shape and elevation
| Token | Value | Use |
|---|---|---|
| `rounded-pill` | 999px | Buttons, chips, tags |
| `rounded-card` | 20px | Cards, FAQ items |
| `rounded-media` | 24px | Photos, product vignettes, phone frames |
| `rounded-bubble` | 18px, with the tail corner at 4px | Chat bubbles |
| `rounded-sm` | 8px | Inputs inside mockups, table cells |

Shadows come from **one light source, top left**:
- `shadow-1`: `0 1px 2px rgba(30,26,23,.06), 0 2px 8px rgba(30,26,23,.05)` (cards at rest)
- `shadow-2`: `0 8px 24px -8px rgba(30,26,23,.18)` (hover, chat mockup)
- `shadow-3`: `0 30px 60px -20px rgba(30,26,23,.30)` (hero phone and peak scene only)

Texture: a 4% opacity SVG grain overlay on `night` sections and the vermilion closing band only (`asset-requests.md#grain`).

## 5. Motion tokens (personality: *chatty and snappy*)
```css
--dur-instant: 100ms; --dur-fast: 160ms; --dur-base: 240ms; --dur-slow: 420ms;
--ease-out: cubic-bezier(.22, 1, .36, 1);      /* arrivals, reveals */
--ease-in: cubic-bezier(.64, 0, .78, 0);       /* exits */
--ease-in-out: cubic-bezier(.65, 0, .35, 1);   /* movement on screen */
--ease-pop: cubic-bezier(.34, 1.56, .64, 1);   /* chat bubble landing, tick completing */
--stagger-chat: 70ms;                          /* message-to-message */
```
- Messages arrive: `translateY(8px) scale(.98)` → `0 / 1`, `--dur-base`, `--ease-pop`.
- Animate only `transform` and `opacity`. No `transition: all`.
- `prefers-reduced-motion: reduce`: every sequence renders its final frame; durations drop to 0.01ms; the peak scene shows its end state as a static composition.

## 6. Components

### Header
- Height 68px, sticky, `paper` at 85% opacity with `backdrop-filter: blur(12px)` *only once scrolled past 8px* (a hairline `line` border appears at the same time).
- Left: logo (`neuramsg-logo.svg`, 132×26). Centre: Product ▾, Solutions ▾, Pricing, Blog, About (Archivo 500, 15px).
- Right: **Book a demo** (primary pill, small).
- Dropdowns: a 2-column panel, `white`, `rounded-card`, `shadow-2`; each item has an icon in a `paper-2` 36px square, a title and a one-line description. They open on hover with a 120ms intent delay, and on click and keyboard (Enter/Space, Esc closes, focus is trapped while open).
- Mobile (<1024px): logo + "Demo" pill + menu button (44×44). The drawer is full-height `paper` with accordion groups and a sticky bottom CTA.

### Announcement bar
32px, `ink` bg, `paper` text, mono 12px uppercase: "Early access open · Free onboarding call →". Dismissible (stored in `localStorage`).

### Buttons (all pill, Archivo 600, sentence case)
| Variant | Rest | Hover | Active | Focus |
|---|---|---|---|---|
| Primary | `vermilion-strong` bg, white text, WhatsApp glyph left | bg `#BF2C15`, glyph nudges `x +2px` | `scale(.97)` | 2px `ink` ring at 3px offset |
| Secondary | transparent, 1.5px `ink` border | `ink` bg, `paper` text | `scale(.97)` | as primary |
| On-night | `paper` bg, `ink` text | `vermilion-bright` bg | `scale(.97)` | 2px `paper` ring |
| Text link | `vermilion-strong`, underline offset 4px | underline thickness 2px | | ring |

Sizes: `md` 52px tall / 24px x-padding / 16px text. `sm` 40px / 18px / 14px. Minimum hit area is 44×44 on touch.
The WhatsApp CTA always opens `wa.me` in a new tab with `rel="noopener"`, and its `aria-label` says "Book a demo on WhatsApp (opens WhatsApp)".

### Eyebrow
Mono, uppercase: `(02)` in `vermilion-strong` + 8px gap + label in `muted`. Sits 20px above every h2.

### Cards
- **Problem card:** `white`, `rounded-card`, `shadow-1`, 28px padding, mono index `01` at top right, `title` + body.
- **Step card:** no background. A large mono number in a 48px vermilion-outlined circle, title, body; connected by a dashed 1px `line` path on desktop.
- **Use-case card:** a photo in `rounded-media` at 4:5, duotone (see §7), with label chip and a one-line caption below.
- **Pricing card:** `white`, `rounded-card`, 1px `line`; the recommended plan gets a 2px `ink` border and an "Most picked" tag `[only once real data exists; until then "Recommended"]`.

### Chat UI kit (code-built mockups)
- Phone frame: 320×640, `ink` bezel 10px, `rounded` 44px, `shadow-3`.
- Header bar: avatar (logo symbol in a vermilion circle), business name "Your Business", a "Verified business" line in mono `muted`. **Never draw Meta's green verified badge.**
- Incoming bubble: `white`, `rounded-bubble` (tail top left). Outgoing: `#FFE9E4` (a vermilion tint), tail top right.
- Quick-reply buttons: full-width `white` rows, `vermilion-strong` text, 1px `line` separators.
- Ticks: grey single ✓ (sent) → grey ✓✓ (delivered) → `tick-read` ✓✓ (read). Drawn as inline SVG (12×8).
- Template variables shown as `{{name}}` chips: mono, `marigold` 20% background.
- Excel grid: `white` cells, 1px `line`, a header row in `paper-2` with mono column letters A, B, C.

### FAQ (accordion)
`<details>`/`<summary>` (works without JS). Row: 24px padding, `title` size question, a + icon rotating 45° on open (`--dur-fast`). Hairline between rows. Answer max `62ch`.

### Footer
`night` bg. Top: a giant `NEURAMSG` wordmark-scale line in Archivo `display-xl` at 6% opacity (decorative, `aria-hidden`), with the tagline over it. Then 4 link columns (Product, Solutions, Company, Legal) + a contact column (WhatsApp, email, social). Bottom row: © line, Meta trademark disclaimer, "Photos: Unsplash".

### Floating WhatsApp button
56px circle, `vermilion-strong`, white chat glyph, bottom right with 20px offset, `shadow-2`. It appears after 600px of scroll, and is hidden while the closing CTA band is in view (no duplicate CTA).

## 7. Imagery treatment
- Photos: `next/image`, AVIF/WebP, `sizes` set per layout, `rounded-media`.
- **Duotone:** a CSS `mix-blend-mode: multiply` vermilion-tint overlay at 0–14% on hover only. Default is a natural photo with `filter: saturate(.9) contrast(1.02)` so skin tones stay true. (Full duotone made people look unnatural; keep it subtle.)
- Every photo has a short generic caption in mono below it ("Seller · Pune market" style is **not** allowed, because we don't know the location). Use use-case captions: "Real estate · site-visit bookings".

## 8. Accessibility rules
- Visible focus ring on every interactive element (2px, 3px offset, `ink`, or `paper` on dark).
- Skip link "Skip to content" as the first focusable element.
- Heading order: one h1 per page; eyebrows are not headings.
- Mockups are `aria-hidden`, with a one-sentence visually hidden description next to them.
- Hit areas of at least 44px; body text at least 16px; nothing conveyed by colour alone (ticks also have a text label for screen readers).
