# Dr. Rinkesh Kumar Bansal: landing page design notes

Read this before changing the page. It records what the page is for, the decisions behind it, and what is still open.

## The brief

- **Who:** Dr. Rinkesh Kumar Bansal, Director & Unit Head, Gastroenterology and Hepato-Biliary Sciences, Fortis Memorial Research Institute (FMRI), Gurugram. Also consults at Fortis Hospital, Manesar.
- **Readers:** patients and families in Delhi NCR with stomach, liver, pancreas or bile duct problems, often anxious and reading on a phone.
- **The page's job:** get a consultation booked, by form, phone call or WhatsApp. Every section should either build trust or lead to one of those three actions.
- **Source of truth for facts:** `../assets/Dr-Rinkesh-Kumar-Bansal-Profile.pdf`. Do not add claims (numbers of patients, success rates, reviews, ratings) that are not in that document or confirmed by the client. Made-up reviews or statistics on a doctor's site are a legal and trust risk.

## Folder layout

```
dr rinkesh/
  assets/                       client material, not served by the site
    Dr-Rinkesh-Kumar-Bansal-Profile.pdf
    design-references/          the 3 reference shots the client liked
    doctor-photos/              original portraits as supplied
  site 1/                       this Next.js project
```

## Stack

- Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS 4 (configured in CSS, no tailwind.config), lucide-react icons.
- Next 16 differs from older versions; see `AGENTS.md` and `node_modules/next/dist/docs/` before using unfamiliar APIs.
- Run: `npm install`, then `npm run dev` (or `npm run build && npm start`).

## Where things live

| File | What it holds |
|---|---|
| `src/lib/site.ts` | **All content and contact details**: phone, WhatsApp, portraits, locations, organ/conditions data, transplant steps, timeline, awards, memberships, FAQs. Edit copy here, not in components. |
| `src/app/globals.css` | Design tokens (`@theme`, incl. `--ease-out`), the `press` utility, hero load animation, focus rings, organ-map ring motion, reduced-motion rules |
| `src/app/layout.tsx` | Fonts, metadata, Physician JSON-LD |
| `src/app/page.tsx` | Section order |
| `src/components/Header.tsx` | Sticky header, pill nav, mobile menu |
| `src/components/Hero.tsx` | Hero with cut-out portrait on brand green |
| `src/components/OrganMap.tsx` | Interactive digestive system map (the signature feature) |
| `src/components/Sections.tsx` | Warning signs, Procedures, Transplant, About, FAQ |
| `src/components/Booking.tsx` | Booking form and WhatsApp hand-off |
| `src/components/Footer.tsx` | Footer and the fixed mobile action bar |
| `src/components/FloatingContact.tsx` | Desktop Call / WhatsApp group docked flush to the right edge |
| `src/app/api/appointment/route.ts` | Form endpoint: validates and logs only (see open items) |

## Visual system

### Colour (Tailwind names in brackets)

| Token | Hex | Use |
|---|---|---|
| Ink (`ink`) | `#10272B` | Text, dark sections (organ panel, transplant, footer) |
| Ink soft (`ink-soft`) | `#4A5D5F` | Secondary text |
| Pine (`pine`) | `#145A4A` | Brand colour, primary buttons, hero portrait background, EUS panel |
| Pine deep (`pine-deep`) | `#0D4034` | Button hover |
| Mint (`mint`) | `#D8EBE1` | Tints, light text on dark backgrounds, highlighted award card |
| Mist (`mist`) | `#EAF0EC` | Soft panels (organ diagram, booking block, chips) |
| Paper (`paper`) | `#F7F9F7` | Page background: a cool off-white, deliberately not cream |
| Marigold (`marigold`) | `#E9A23B` | **Attention only**: the organ-map booking button, the transplant button, the focus ring on dark surfaces. Do not spread it around. |
| Marigold soft (`marigold-soft`) | `#FBEED6` | Warning-signs band only |

### Type

- **Schibsted Grotesk** (`font-display`), 600: headings, set tight (`tracking-[-0.03em]`) only at display sizes. Small text (logo, labels) keeps normal tracking.
- **Hero H1 size is deliberately moderate** (client feedback): `2rem` on phones, `2.6rem` from `sm`, `3.25rem` at `lg`, `3.5rem` at `xl`, leading 1.08, three lines on desktop. The whole hero (headline, intro, buttons, proof points and portrait) must fit in one viewport at 1366×768; the portrait height is capped with `lg:h-[min(34rem,calc(100svh-8.5rem))]`. Don't enlarge the H1 or add vertical padding without re-checking that.
- **Figtree** (`font-sans`): body and UI.
- Sentence case everywhere. No all-caps labels, no single highlighted word in headlines, no eyebrow labels above every heading. Headlines, buttons and labels end without a full stop.
- The hero role line is quiet text after a short pine rule (not a pill badge); phones show the short form "FMRI Gurugram".
- Body text kept under ~65 characters per line (`max-w-[58ch]`/`[65ch]`).

### Shape and depth

- Large blocks use `rounded-[var(--radius-blob)]` (2rem); cards use `rounded-3xl`; buttons and chips are fully rounded pills (taken from the reference designs).
- Shadows are neutral (ink-based) and only on the floating hero card and the docked contact group. No coloured shadows. Other cards use a hairline ring (`ring-1 ring-ink/5`). No translucent/blurred cards except the sticky header.

### Signature

- **Ultrasound rings** (EUS is his specialty): concentric rings behind the hero portrait, and the same rings in the organ map, centred on the selected organ and gliding to the next one when the choice changes (`.sweep`, centres in `OrganMap.tsx`). Use the motif only in these two places.

### Focus

- `:focus-visible` draws a 3px ink outline on light surfaces. Dark blocks carry the class `on-dark` (organ panel, EUS panel, transplant, footer) and switch the ring to marigold. The docked contact buttons use an inset ring (white on pine, ink on WhatsApp green). Keep `on-dark` on any new dark block.

### Motion

- One easing curve, `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`). Feedback 150–200ms, entrances 300–600ms.
- One orchestrated moment: the hero text rises in on load (`.rise`, `.rise-1`…`.rise-5`).
- All other motion answers a user action (organ selection and its rings, FAQ open, hover colour). Buttons use the `press` utility: colour transition plus `scale: 0.98` on press.
- Transitions name their properties (`transition-colors`, `transition-[translate,opacity]`); never `transition-all` or animated width/height.
- `prefers-reduced-motion` turns it all off. Do not add scroll-reveal animations to every section.

## Page structure and why

1. **Hero:** headline states the outcome patients want ("often without open surgery"). Three actions: Book (primary, full width on phones), Call, WhatsApp (text link). Proof points sit right below: DNB from Sir Ganga Ram, Medanta transplant fellowship, the 2025 Fortis award. One floating card on the portrait answers "where" and "which language".
2. **"Where is the problem?" organ map:** the signature feature. Patients pick an organ (on the diagram or the chips), see the conditions treated and the tests used, then "Book a consultation about this" scrolls to the form with the concern pre-selected (a `select-concern` window event). It turns browsing into self-qualification.
3. **Warning signs:** red-flag symptoms with a "Call 112" button. This builds trust and is the responsible thing to show.
4. **Procedures:** EUS gets the large feature panel because it is his specialty and the subject of his research awards; endoscopy, colonoscopy and ERCP sit below as equal cards.
5. **Liver transplant journey:** the 5 steps from the PDF (a real sequence, so the numbering is justified), ending with "Book a transplant evaluation".
6. **About:** training timeline (Sir Ganga Ram → Medanta → Fortis), studio portrait, memberships, awards.
7. **Booking:** a short form (name, mobile, concern, location, optional note), with call/WhatsApp alongside. On success it offers to send the same request on WhatsApp.
8. **FAQ:** answers the doubts that stop people booking (where, when to see a specialist, does endoscopy hurt, EUS vs endoscopy, what to bring, language).
9. **Footer** with both locations, plus the **fixed mobile bar** (call, WhatsApp, book) on screens below `lg`.
10. **Docked Call / WhatsApp group** (`src/components/FloatingContact.tsx`), desktop (`lg`+) only: two joined 56px square buttons (rounded on the left only) sitting flush against the right edge of the window, vertically centred. The group slides in from the edge once the visitor scrolls past ~60% of the first screen (the hero already has both buttons). On hover or keyboard focus a small ink label fades in to the left of the button. WhatsApp uses its brand green `#25D366` so it's recognised at a glance; this is the only off-palette colour.

## Images

| File in `public/images` | Source | Where it's used |
|---|---|---|
| `dr-rinkesh-cutout.png` | Client (transparent cut-out, 365×398) | Hero, on pine with ultrasound-style rings |
| `dr-rinkesh.jpg` | Client (grey studio shot, 373×547) | About section |
| `eus-imaging.jpg` | Unsplash stock | EUS panel |
| `transplant-team.jpg` | Unsplash stock | Transplant section |
| `consultation.jpg` | Unsplash stock | Booking block (desktop only) |
| `procedure-suite.jpg` | Unsplash stock | Not used yet; spare |

Rules: never use a stock person as if it were Dr. Bansal. Stock images must stay generic (rooms, screens, teams). Both client portraits are low resolution; ask for originals before launch, as the hero upscales the cut-out on large screens.

## Open items before launch

- [x] Phone and WhatsApp numbers set to +91 98701 70676 in `src/lib/site.ts`.
- [ ] Connect `src/app/api/appointment/route.ts` to the clinic's CRM, email or a Google Sheet. It only logs at the moment.
- [ ] Confirm the membership listed as "American Society for Gastrointestinal Association" (as written in the PDF; it is probably the American Gastroenterological Association or ASGE).
- [ ] Higher-resolution portraits.
- [ ] Real patient reviews (e.g. Google reviews) if the client can provide them: the strongest missing conversion element. Best placed after the awards, before Booking.
- [ ] Domain, OG image, favicon, analytics and conversion tracking on the three actions (form submit, `tel:` click, WhatsApp click).
- [ ] Privacy notice for the form.
