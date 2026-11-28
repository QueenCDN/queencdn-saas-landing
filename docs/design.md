# Design Rules

> Read this file before writing any code. These rules are mandatory for every page and component.
> The design direction (palette, fonts, references) will be added below after the design session.

## ❌ Forbidden

- Purple-blue (or any "AI startup") gradients
- Emojis used as icons
- Three identical cards in a row as the default layout for every section
- Everything centered on every section
- Glassmorphism, frosted glass cards, 3D blobs and abstract "AI" shapes
- Generic marketing copy: "Revolutionize your experience", "Unlock your potential", "Seamless solutions", "Elevate your…"
- Lorem ipsum or any placeholder text
- Random stock illustrations (3D characters, flat people)
- More than 2 font families
- More than 3 main colors plus 1 accent
- Heavy shadows, glowing borders, neon outlines (unless the design direction asks for it)
- Animations on every element, autoplay carousels, parallax overload
- Inventing extra pages, sections or features that are not in `docs/prompt.md`

## ✅ Required

- A limited palette: 2–3 main colors and 1 accent, used consistently
- Strong, expressive typography: large headings, clear size hierarchy
- Asymmetric and varied layouts: alternate section structures, use grids with intent
- Real photos (Unsplash / Pexels) that match the brand mood
- Icons only from one set (Lucide)
- Concrete, believable content: names, prices, addresses, hours, numbers
- Generous whitespace and a consistent spacing scale
- Subtle motion only: fade/slide on scroll, smooth hover states
- Mobile first: every section must look intentional on a 360px screen
- Accessible contrast (WCAG AA), visible focus states, alt text on images

## Design Direction

> Draft by Claude (2026-11-28), based on the plan table: "dark, bento grid, careful animations", Geist + Geist Mono. Waiting for Roman's references to adjust.

### Mood / References

- Dark, sharp, quiet. A calm tool, not a loud startup: lots of black space, hairline lines, one lime accent.
- The product is the hero: real UI mockups in HTML/CSS (board, timeline, chat) instead of abstract shapes.
- Feels engineered: mono labels, keyboard shortcuts, tabular numbers.

### Colors

| Role | Name | HEX |
|------|------|-----|
| Background | Ink | `#0C0D0C` (light theme: `#F6F6F1`) |
| Surface | Graphite | `#151716` (light: `#FFFFFF`) |
| Text | Paper | `#ECEDE6` (light: `#121412`), muted `#8F948C` / `#5E635C` |
| Lines | Hairline | `#262926` (light: `#E0E1DA`) |
| Accent | Lime | `#C9F35D` (text on light theme: olive `#4D6B00`) |

### Typography

| Use | Font | Weights |
|-----|------|---------|
| Headings | Geist Variable | 500–600, tight tracking (−0.03 to −0.05em) |
| Body | Geist Variable | 400–500 |
| Labels, numbers, shortcuts | Geist Mono Variable | 400–500, uppercase labels |

Hero H1: `clamp(2.75rem, 8vw, 6rem)`, line-height 0.95.

### Spacing & Radius

- Container 1216px (76rem), side padding 16px mobile / 32px desktop.
- Section rhythm: 96–128px desktop, 64–80px mobile.
- Radius: 14px cards, 8px inner elements, full-round buttons and pills.
- No heavy shadows: separation by 1px lines and surface tone. One soft shadow only on floating mockup panels.

### Signature moves

1. Hairline "blueprint" grid behind the hero, fading out.
2. Mono system labels: `01 — Features`, `⌘K`, `NEW` pill.
3. Real product UI inside every bento card (board, timeline, chat, files, phone).
4. Lime used once per screen: main CTA, active state or "today" marker. Never as a background for big areas.
5. Asymmetric layouts: big left-aligned headings, text and actions on the side.

### Components Notes

- Buttons: primary = lime pill, secondary = outlined pill, ghost = text.
- Theme: dark by default, toggle in the header, saved in localStorage.
- Motion: fade + 16px slide on scroll for blocks only, hover = color change or 2px arrow nudge.
