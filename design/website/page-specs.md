# NeuraMsg website: page specs

Copy source: `content/website-copy.md` (cited as `copy#section`). Tokens: `design-system.md`. Motion detail:
`motion-spec.md` (cited as `M-n`). Assets: `asset-requests.md` (cited as `A-n`).
Breakpoints: **mobile** < 768 · **tablet** 768–1279 · **desktop** ≥ 1280.

## Home: scroll narrative

| # | Section | Beat | Device | Height (desktop) |
|---|---|---|---|---|
| 0 | Announcement + header | — | — | 100px |
| 1 | Hero | Recognition | **Reveal** (masked headline lines) + time-based chat sequence | 100svh |
| 2 | Channel and industry strip | Recognition | Marquee (CSS, pauses on hover) | 120px |
| 3 | (02) The problem | Tension | **Sticky stack** (4 cards stack and step back) | ~220vh |
| 4 | (03) The broadcast (**peak**) | Turn | **Pin + scrub** | 250vh |
| 5 | (04) How it works | Substance | Reveal (step-by-step, path draws on enter) | auto |
| 6 | (05) Feature rows 01–05 | Substance | **Parallax planes** (photo vs UI vignette) | auto |
| 7 | (06) Product tour | Substance | Interaction (auto-advancing tabs), dark section | 100vh |
| 8 | (07) Who it's for | Range | **Horizontal pan** (desktop); swipe carousel (mobile) | 200vh |
| 9 | (08) Pricing teaser | Commitment | Reveal | auto |
| 10 | (09) FAQ | Commitment | None (still; reading zone) | auto |
| 11 | Closing CTA band | Commitment | Mask reveal (inset → full-bleed, toggle not scrub) | 90svh |
| 12 | Footer | — | — | auto |

Check: 5 device families (reveal, sticky stack, pin+scrub, parallax, horizontal pan); no device twice in a row;
2 scrubbed acts (4 and 8); no section over 250vh; something changes within every 100vh.
A primary CTA is visible in: the header (always), hero, how-it-works end, after the feature rows, the pricing teaser and the closing band.

---

### 0. Announcement bar + header
- Copy: `copy#global-elements`. Spec: `design-system.md §6 Header`.
- Conversion: header "Book a demo" pill (always visible, Fitts: top right).

### 1. Hero (Recognition)
- **Copy:** `copy#01-hero`. Headline split into 3 lines for display: "TURN EVERY / CHAT INTO / A CUSTOMER." The word "CUSTOMER." is set in `vermilion`.
- **Layout, desktop:** 12-col. Left cols 1–7: eyebrow (mono: `WhatsApp · Instagram · SMS · Email`) → headline `display-xl` → lead (max 46ch) → CTA row (primary "Book a demo on WhatsApp" + secondary "See how it works ↓") → microcopy row (3 items, mono 12px, `leaf` check glyph). Right cols 8–12: the phone mockup (A-1, code-built) tilted `rotate(-3deg)`, with 2 floating "notification" cards outside the phone frame: "Broadcast sent · 1,248 contacts" (top left, overlapping the frame) and "New lead assigned to Priya" (bottom right). These are illustrative UI, not claims, and the numbers are clearly mock data.
- **Tablet:** the same, but the headline spans the full width above, and the text and phone sit side by side below it.
- **Mobile:** headline (size floor 52px), lead, CTAs stacked full-width, then the phone at 86% width, then microcopy. The primary CTA must be within the first viewport (at 360×740 it sits at ~y=520).
- **Background:** `paper`, with a single large logo-symbol outline (A-2) at 4% opacity behind the phone, cropped by the right edge. No gradients.
- **Motion:** M-1 (headline mask reveal), M-2 (chat sequence loop).
- **Accessibility:** the phone is `aria-hidden`; a visually hidden description reads "Example: a broadcast offer arrives, the customer taps Check price, and the chatbot replies with the price list."

### 2. Channel and industry strip
- **Copy:** `copy#02-channel-and-industry-strip`.
- **Layout:** a hairline-bordered band. Left fixed label (mono, "Built for businesses that sell on chat"); right a CSS marquee of chips (industries) with a channel glyph between groups. On mobile the label sits above and the marquee is full width.
- **Motion:** M-3 marquee, 40s linear, pauses on hover/focus; static wrapped chips under reduced motion.

### 3. (02) The problem (Tension)
- **Copy:** `copy#03-the-problem`.
- **Layout, desktop:** a 2-column sticky layout. Left (cols 1–5) is sticky at top 120px: eyebrow, h2 `display-l`, the photo `woman-glasses-phone.jpg` (A-6) at 4:5 below it in `rounded-media`. Right (cols 7–12): 4 problem cards; each card is `position: sticky; top: 140px + n×16px`, so as you scroll they stack like a pile of unread chats; earlier cards scale to `.96` and dim to 70% (M-4). Each card has an "unread" badge (a vermilion circle with the count 3, 7, 12, 24) to make the overload visible.
- **Mobile:** h2, then cards in normal flow (no sticky), each revealing (M-6); the photo is dropped on mobile to keep the pace.
- **Conversion:** none (tension beat).

### 4. (03) The broadcast: the peak (Turn)
- **New copy** (adds to `website-copy.md`; same voice):
  - Eyebrow: `(03) The fix`
  - Headline: "ONE SHEET IN. EVERY CUSTOMER REACHED."
  - Captions that change with scroll progress (mono, bottom left):
    1. "Upload the Excel sheet you already have."
    2. "Match columns to your template: {{name}}, {{offer}}."
    3. "NeuraMsg sends to everyone who opted in, at a safe pace."
    4. "Delivered. Read. Replied."
- **Layout, desktop:** the section is 250vh with a sticky 100vh stage on `paper-2`. Stage left (cols 1–6): an Excel grid (A-3), 8 visible rows with columns `Name · Phone · City · Offer`. Stage right (cols 7–12): a phone mockup's chat list. Headline sits top-left over the stage; captions bottom-left; a thin progress line along the bottom (vermilion).
- **Timeline (M-5, scrubbed):**
  - 0–20%: the grid fills in row by row; column headers pulse once.
  - 20–40%: the `Name` and `Offer` header cells lift and connect via 2 drawn lines to `{{name}}` / `{{offer}}` chips in a template card between the grid and the phone.
  - 40–75%: rows peel off the grid one after another (translate + scale down) and turn into chat bubbles that land in the phone list; each landing shows ✓.
  - 75–100%: the ticks progress ✓ → ✓✓ → blue ✓✓ in a wave; 3 bubbles get a reply chip "Interested 👋" `[emoji allowed here only as message content]`; the counter in the template card reads "Read 6 of 8" (mock numbers, labelled "Preview").
- **Mobile (< 768):** no pin. The same 4 steps become a vertical sequence of 4 small cards, each animating once on entry (M-6), ending with the phone.
- **Reduced motion:** a static composed final frame (grid, template card, phone with read ticks) plus all 4 captions as a list.
- **Conversion:** after the stage, a centred line: "Want to see it with your own list?" + primary CTA.

### 5. (04) How it works (Substance)
- **Copy:** `copy#04-how-it-works`.
- **Layout, desktop:** h2 left-aligned; 4 step columns in a row connected by a dashed path; each step: mono number in a vermilion-outlined circle, `title`, body. **Tablet:** 2×2. **Mobile:** a vertical list with the dashed line running down the left.
- **Motion:** M-7 (steps reveal in order, the path draws between them; triggered once at 30% in view).
- **Conversion:** the primary CTA under the steps, left-aligned.

### 6. (05) Feature rows 01–05 (Substance)
- **Copy:** `copy#05-feature-rows-numbered-0105`.
- **Layout:** the section header (eyebrow + h2), then 5 rows separated by hairlines. Each row is a 12-col split; odd rows put text left (cols 1–5) and visual right (cols 7–12), even rows mirror. Text: big mono index `01` in `vermilion`, `display-m` headline, body, a bullet list as compact chips. The visual is a `rounded-media` frame with 2 planes: a back photo (A-6..A-9) and a front code-built UI vignette (A-4 set) overlapping its bottom edge by 15%.
- **Rows → visuals:** 01 broadcast (photo `d2c-owner-packages`, vignette: campaign report card) · 02 chatbot (no photo; vignette: flow builder on a dotted canvas, full frame) · 03 Instagram (photo `woman-sari-phone`, vignette: comment → DM pair) · 04 inbox (photo `team-laptop-duo`, vignette: inbox list with assignee avatars) · 05 analytics (no photo; vignette: template preview + cost estimate card).
- **Mobile:** stacked: index, headline, visual, body, chips.
- **Motion:** M-8 parallax (the photo moves at 0.9× and the vignette at 1.1× of scroll; ±40px max).
- **Conversion:** after row 05, an inline CTA strip on `paper-2`: "See all features →" (secondary) + primary CTA.

### 7. (06) Product tour (Substance, dark)
- **Copy:** `copy#06-product-tour-tabs`.
- **Layout:** `night` section with grain. h2 in `paper`. A tab bar (pill segmented control, `night-2`): Broadcasts · Chatbot · Inbox · Instagram · Contacts. Below it, a large app-window frame (A-5, code-built "desktop app" UI, 16:10) showing the active tab's screen. The caption sits under the frame (mono, `on-night-muted`).
- **Behaviour:** auto-advances every 6s while in view and not hovered (a progress bar under the active tab fills). User click stops auto-advance. Tabs are a WAI-ARIA tablist (arrow keys).
- **Mobile:** tabs become a horizontally scrollable chip row; the frame becomes a phone frame showing the mobile version of each screen.
- **Motion:** M-9 (cross-fade + 12px slide between screens).

### 8. (07) Who it's for (Range)
- **Copy:** `copy#07-use-cases`.
- **Layout, desktop:** 200vh section; sticky 100vh stage; the h2 is on the left (cols 1–4), and on the right a horizontal track of 5 use-case cards (each 420px wide, 4:5 photo + label chip + caption) pans left as you scroll (M-10). **Mobile/tablet:** a horizontal scroll-snap carousel with visible next-card peek (85% width cards) and dots.
- **Photos:** A-6 set (`d2c-box-packing`, `real-estate-call`, `tutor-laptop`, `clinic-office`, `team-meeting`).
- **Reduced motion:** the track becomes a normal wrapped grid.

### 9. (08) Pricing teaser (Commitment)
- **Copy:** `copy#08-pricing-teaser` + plan names from `copy#pricing`.
- **Layout:** left: h2 + body + text link "See plans →". Right: a "Meta charges explained" card: 3 rows (Marketing · Utility · Authentication: "billed by Meta per message") + 1 highlighted row ("Replies within 24 hours: free") with a `leaf` tag. No prices are shown until the founder supplies them `[NEED]`.
- **Conversion:** primary CTA "Ask about early-access pricing" (prefilled WhatsApp text "pricing").
- **Motion:** M-6 reveal.

### 10. (09) FAQ (Commitment)
- **Copy:** `copy#09-faq`. 2-column on desktop: left sticky h2 + "Still unsure? Ask us on WhatsApp" link; right: the accordion (8 items). The first item is open by default.
- **SEO:** FAQPage JSON-LD generated from the same data.

### 11. Closing CTA band (Commitment)
- **Copy:** `copy#10-final-cta`.
- **Layout:** full-bleed `vermilion-strong` (#D4321A) with grain. All text white (≈6.6:1, passes AA at every size). Primary "on-night"-style button (`paper` bg, `ink` text) so it stands out on vermilion. A giant logo symbol (A-2) in `vermilion` (#EF3D23, a tone lighter than the band) bleeds off the bottom right.
- **Motion:** M-11 (the band starts as an inset rounded card and expands to full-bleed when 25% in view; toggle, not scrub).

### 12. Footer
- Spec: `design-system.md §6 Footer`. Links from `copy#global-elements`.

---

## Inner page templates

### T1: Feature/solution page (`/features`, `/solutions/[slug]`)
1. Breadcrumb (mono) + eyebrow → H1 (`display-l`) left, lead, primary CTA. Right: one hero vignette from the A-4 set matching the topic.
2. "What you can do": 3–4 cards (problem-card style, without unread badges).
3. How it works: 3 steps (the home step component, 3-up).
4. A one-row feature vignette (reuse the home feature row component).
5. FAQ (3–4 items; FAQPage JSON-LD).
6. Closing band (shared component).
Related links row ("Also see: …") for internal linking.

### T2: Pricing
1. H1 + lead, centred (the only centred hero, because pricing is a comparison view).
2. 3 plan cards (Starter / Growth / Agency); Growth is marked "Recommended". The price slot reads "Early-access price on request". CTA per card "Ask about this plan" (prefilled WhatsApp with the plan name).
3. The "Meta charges explained" card at full width.
4. Pricing FAQ (4 items).
5. Closing band.

### T3: About
1. H1 + 3 short paragraphs (`copy#about`) on the left; photo `market-seller-phone.jpg` on the right (4:5).
2. The values row (3 items, mono index).
3. Founder block: `[NEED: photo, name, story]`. If it's missing at launch, hide the block (don't show a placeholder).
4. Closing band.

### T4: Contact
1. H1 + body. 3 large action cards: "Book a demo" (primary, WhatsApp), "Pricing questions" (WhatsApp), "Email us" (mailto). Hours line.
2. A QR code of the WhatsApp link (A-11) for desktop visitors who want to continue on their phone.

### T5: Legal (privacy, terms, refund, data deletion)
- Prose layout, max 760px, a sticky table of contents on the left on desktop, "Last updated" date, plain typography (no motion).

### T6: Blog index and post
- Index: a featured post (large card) + a grid of cards (cover 16:9, title, 1-line excerpt, read time).
- Post: max 720px prose, an H1, meta row (date, read time), cover, body, an inline CTA card after ~60% of the post, related posts. Article JSON-LD.

### 404
"This chat went unanswered." + a phone mockup with a single grey-tick bubble "Hello?" + "Go to home" and "Book a demo" buttons.
