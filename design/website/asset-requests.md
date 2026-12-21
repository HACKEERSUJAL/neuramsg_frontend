# NeuraMsg website: asset requests

Owner tags: **FE** = built in code by frontend-engineer · **GD** = graphic-designer · **Founder** = only the user can supply.
Budgets: hero total media ≤ 200KB (it's code-built, so mostly 0KB), each photo ≤ 120KB served as AVIF/WebP via `next/image`.

| ID | Asset | Where | Spec | Owner | Status |
|---|---|---|---|---|---|
| A-1 | Hero phone chat mockup | Hero | HTML/CSS + inline SVG ticks; 320×640 frame; chat UI kit from `design-system.md §6`; mock data in a typed array | FE | To build |
| A-2 | Logo symbol outline / fill | Hero bg (4% opacity), closing band | From `public/brand/neuramsg-symbol.svg`; as an inline React component so the colour is CSS-controlled | FE | Source exists (`D:/Neura/logos/.../03-Vector`) |
| A-3 | Excel grid + template card + phone list | Peak broadcast | HTML/CSS; 8 rows of mock contacts (Indian first names, phone numbers masked like `98•••• 4210`) | FE | To build |
| A-4 | UI vignettes set (5) | Feature rows, solution pages | Campaign report card · flow builder (nodes on a dotted canvas, 3 nodes + 2 edges) · Instagram comment → DM pair · inbox list with assignees · template preview + cost estimate | FE | To build |
| A-5 | Desktop app screens (5) | Product tour | 16:10 app window: sidebar + content; one screen per tab; also a mobile variant per tab | FE | To build. Replace with real screenshots once the app exists |
| A-6 | Use-case and section photos | Problem, use cases, feature rows, About | Already downloaded to `public/images/stock/` (see `content/image-credits.md`). Crops: 4:5 for cards, 4:3 for feature rows | — | ✔ Ready |
| A-7 | Channel glyphs | Strip, hero eyebrow, inbox mockup | Monochrome simple glyphs: chat bubble (WhatsApp), camera-square (Instagram), message-square (SMS), mail (Email). **Do not use Meta's official logos** in our own UI except as permitted by Meta brand guidelines; generic glyphs + the word is safest | FE (lucide icons) | To build |
| A-8 | WhatsApp CTA glyph | Primary buttons, floating button | Generic chat-bubble icon (lucide `MessageCircle`), 18px, `currentColor` | FE | To build |
| A-9 | Grain texture | Night sections, closing band | SVG `feTurbulence` noise as an inline data URI, 4% opacity, `mix-blend-mode: overlay` | FE | To build |
| A-10 | OG / social share images | Every page | 1200×630, generated with `opengraph-image.tsx` (`next/og`): paper bg, Archivo display title, logo, a vermilion corner shape | FE | To build |
| A-11 | WhatsApp QR code | Contact page | SVG QR of the `wa.me` link, generated at build time (`qrcode` package) | FE | Needs the number |
| A-12 | Favicon, app icons | All | `favicon.ico`, `icon.png` 512, `apple-icon.png` from `D:/Neura/logos/.../05-Icons` | FE | Source exists |
| A-13 | Founder photo | About | 4:5, ≥ 1200px tall, natural light | **Founder** | `[NEED]` |
| A-14 | Real product screenshots | Product tour, feature rows | Replaces A-4/A-5 once the SaaS exists | Founder / FE | Later |
| A-15 | Blog covers (3) | Blog | 16:9 1600×900; use `hands-phone.jpg`, `developer-headphones.jpg`, `d2c-owner-packages.jpg` with a title overlay | FE | To build |
| A-16 | Clinic reception / shop-counter photos | Clinics card, About | No good free Unsplash match. Commission or shoot later | GD / Founder | Gap; use `clinic-office.jpg` meanwhile |

## Founder inputs blocking launch
1. WhatsApp number (international format) for every CTA and A-11.
2. Facebook and Instagram page URLs, contact email.
3. Registered business name and address (legal pages, footer).
4. Plan prices (optional; the site works with "price on request").
