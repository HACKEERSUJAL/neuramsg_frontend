# NeuraMsg website: creative directions

## The job
- **Conversion:** tap "Book a demo on WhatsApp" (opens wa.me with a prefilled message).
- **Audience:** Indian SMB owners and agency leads who live on WhatsApp all day and distrust software hype.
- **Feeling in 3 seconds:** "This is bold, it gets how I sell, and it's not another foreign enterprise tool."
- **Assets:** vermilion `#EF3D23` logo (speech bubble with a wave stroke and a voice-bar motif), symbol and white versions,
  13 Unsplash photos of Indian sellers, teams and workplaces (`content/image-credits.md`), no product screenshots yet
  (UI is built in code), no customer proof yet.
- **References the user likes:** telixo.co (numbered sections, chat mockup hero, problem → steps → tour → FAQ),
  channelsify.com (calm numbered feature rows, product media per row, short closing CTA).

**Visitor journey:** A shop or agency owner arrives from Instagram or Google. They doubt that this is safe ("will my
number get banned?") and simple enough for them. They're convinced by seeing their own Excel list turn into a
WhatsApp broadcast and a bot replying in plain English. Then they tap "Book a demo" and they're on WhatsApp, where
they already feel at home.

## The brand truth we design from
Everyone in India knows the language of a chat: the grey single tick, the double tick, the moment it turns read.
A sale starts the moment someone replies. NeuraMsg's logo is literally a speech bubble with a voice wave inside it.
So the site should *feel like conversation*: messages arriving, ticks completing, replies landing, rather than
abstract "SaaS gradients". The vermilion is loud on purpose. It is the colour of a shop signboard, not a bank.

---

## Direction A: "Counter Talk" (recommended)
**Concept:** The energy of a busy shop counter, organised. A warm paper-and-vermilion world where real Indian
sellers and real-looking chat UI sit side by side, and one big moment shows an Excel sheet turning into thousands of
delivered messages.

**Feeling curve**
1. Hero: *recognition*. "That's me, on my phone all day." Calm confidence, big type.
2. Problem: *tension*. The chaos of one phone and missed leads; chat bubbles pile up and overflow.
3. **Peak: the broadcast.** A pinned scene: Excel rows slide in, columns map to `{{name}}`, and the rows fly out as
   chat bubbles that land and tick ✓ → ✓✓ → read. The one extraordinary moment.
4. Features: *substance*. Calm numbered rows (Channelsify-style), each with a code-built UI vignette.
5. Use cases: *range*. A horizontal strip of real-looking businesses (photos with a vermilion duotone treatment).
6. FAQ + CTA: *commitment*. Quiet and honest, then a big vermilion closing band with the WhatsApp CTA.

**Page grammar:** product-theatre + editorial. Large asymmetric type, numbered beats `(01)`, product vignettes built in
HTML/CSS rather than screenshots. This fits because we have no screenshots, and code-built UI animates better anyway.

**Palette**
| Token | Hex | Why |
|---|---|---|
| Vermilion | `#EF3D23` | The logo. Used for CTAs, the peak scene, and the closing band. Never for body text on white (fails contrast at small sizes; use `#C92F18` for text links). |
| Ink | `#17120F` | Warm near-black, softer than pure black next to cream. Text and dark sections. |
| Paper | `#FBF6EF` | Warm off-white, like a receipt book. Keeps vermilion from feeling aggressive. |
| Marigold | `#FFB020` | Festive, Indian, used sparingly for highlights ("Diwali offer" tags, read-tick accents). |
| Leaf | `#1F8A5B` | Success only (delivered, connected). A deliberately muted green, not WhatsApp's brand green. |

**Type:** *Bricolage Grotesque* (display; characterful, slightly quirky, variable weight, matches the logo's rounded
energy) + *Instrument Sans* (text; clean, narrow, very readable at small sizes). Hero display up to `clamp(3rem, 8vw, 8.5rem)`,
tight tracking.

**Imagery:** Unsplash photos in a duotone (ink to paper) with a vermilion accent shape cut over them, so stock never
looks like stock. Product UI built in code: chat bubbles, Excel grid, flow builder nodes.

**Motion personality:** *Chatty and snappy.* Things arrive like messages: quick ease-out, a tiny spring on landing,
staggered like typing. No floaty parallax.

**References**
- **telixo.co:** the numbered section rhythm and the code-built chat mockup hero.
- **channelsify.com:** calm numbered feature rows with one visual each.
- **Cred / Zepto marketing sites:** Indian consumer brands that use big confident type and one loud colour without looking corporate.

---

## Direction B: "Night Shift"
**Concept:** Your business keeps talking after you close the shutter. A dark cinematic site where the clock moves from
9 am to 11 pm as you scroll, and NeuraMsg keeps answering.

**Feeling curve:** hero (calm, dark, a single glowing chat) → tension (the shutter closes, messages pile up unread) →
**peak: the clock scrub** (the sky darkens, the bot answers each one, ticks turn read) → features (glowing panels) →
use cases → CTA at "11:02 pm: new order".

**Grammar:** cinematic full-bleed, story-scroll. **Palette:** ink `#0E0B0A`, vermilion glow `#EF3D23`, warm lamp
`#FFC46B`, slate text `#B9AFA8`. **Type:** *Unbounded* (wide, bold display) + *Inter Tight*.
**Imagery:** almost no photos; night-lit UI and a stylised shopfront illustration. **Motion:** slow, atmospheric, 2 scrub acts.
**References:** Apple product "night mode" pages (light as the story), Linear (dark polish), Telixo (chat mockup).

**Trade-off:** striking, but dark sites convert less well with non-technical SMB audiences, and it needs a commissioned
illustration (budget and time).

---

## Direction C: "Ledger"
**Concept:** Calm, utilitarian clarity: everything in one login, laid out like a well-kept ledger. A bento grid of
product tiles that assembles into the full inbox.

**Feeling curve:** hero (plain statement, white) → problem (simple numbered list) → **peak: bento assemble** (tiles
slide together into one inbox screen) → features index → pricing → CTA.

**Grammar:** bento-utility. **Palette:** white `#FFFFFF`, ink `#111111`, vermilion only for CTAs, grey `#F2F2F0` tiles.
**Type:** *Geist* + *Geist Mono* for eyebrows and counters. **Imagery:** UI only, no photos. **Motion:** precise, minimal.
**References:** Channelsify (closest), Linear, Vercel.

**Trade-off:** safe and fast to build, but it's the look every SaaS has. It hides the warmth and the Indian context that set
NeuraMsg apart from Wati and Interakt.

---

## Recommendation: A, "Counter Talk"
It's the only direction that uses the brand's loud vermilion as an asset, puts the Indian seller on screen, and makes the
core feature (Excel → broadcast) the emotional peak. It also builds fast: code-built UI, photos we already have, one
pinned scene, and no commissioned illustration.

## Anti-generic check (Direction A)
- No purple/blue gradient, no gradient text, no glassmorphism. ✔
- Hero is asymmetric with live chat UI, not centred text + floating screenshot. ✔
- Features are numbered rows with distinct UI vignettes, not 3 emoji cards. ✔
- No fake logo strip and no invented stats; proof slots are marked `[NEED]`. ✔
- Display face plus text face, real scale contrast. ✔
- Mixed radii (bubbles 18px with a tail, cards 10px, buttons pill), one light source for shadows. ✔
- Counters: section numbers `(01)` are kept as an editorial device taken from the reference the user chose, not as decoration; there's no "01 / 06" scroll counter. ✔
- Reveals are reserved for beats; most text simply sits still. ✔
- Stock people are duotone-treated and captioned generically, never presented as customers. ✔

---

## Chosen: Direction D, "Reference blend" (user decision, 2026-12-21)
The user asked to follow telixo.co and channelsify.com directly. Their CSS was read (scratch copies, not stored in the repo):

| | telixo.co | channelsify.com | NeuraMsg takes |
|---|---|---|---|
| Display type | Archivo variable (wdth 62–125), uppercase, wdth 80 / wght 820 | Sora | **Archivo variable**, uppercase condensed headlines |
| Mono labels | IBM Plex Mono | JetBrains Mono | **JetBrains Mono** for `(01)` eyebrows, tags |
| Background | paper `#FAFAF7`, paper-2 `#EEEEE9` | cream `#F3F0EA`, mist `#F6F5F2`, paper `#FFF` | warm paper `#FAF8F4` + `#F1EDE6` |
| Ink | `#252525`, muted `#6E6E73` | `#1C1914`, muted `#6A645A` | `#1E1A17`, muted `#6B655D` |
| Accent | green `#20C28B` | tangerine `#FF7A1A` | **vermilion `#EF3D23`** (logo), `#D4321A` for text and buttons |
| Dark section | none | night `#121110` | night `#151210` for the product tour and closing CTA |
| Radii | pill 999px, cards 16–28px | pill, media 24px | pill buttons, cards 20px, media 24px, chips 999px |
| Hero | giant kinetic lines at 13.5vw + chat mockup | statement + 2 CTAs + product media | giant condensed headline + live chat mockup |
| Scroll | Lenis smooth scroll | plain | native scroll (no smooth-scroll library; better on low-end Android) |

Everything else in Direction A (the Excel → broadcast peak, Indian photos with duotone treatment, chatty motion)
stays, because it fits inside this visual language. Copy, logo and colour are NeuraMsg's own. No text, images or
code are copied from either site.
