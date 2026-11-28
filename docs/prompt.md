# Project Brief — Flowmate

> SaaS product landing page. Fictional brand, built as a portfolio project by **queencdn**.

## 1. Tech Stack

- **Framework:** Astro (latest), static output
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Icons:** Lucide
- **Fonts:** self-hosted via Fontsource (see `docs/design.md`)
- **Content:** features, plans, FAQ and changelog live in data files (`src/content/` or `src/data/`), not hardcoded in components
- **Forms:** Netlify Forms
- **Animations:** CSS and minimal JS (scroll reveal, hover), no heavy libraries
- **Theme:** dark by default, light theme toggle
- **Language of the site:** English
- No backend in this version

## 2. Hosting

- **Netlify**, auto-deploy from GitHub (`main` branch)
- Build command: `npm run build`, publish directory: `dist`
- Forms handled by Netlify Forms (`data-netlify="true"`)
- Deploy previews for pull requests

## 3. Concept & Vision

**Idea:** a landing page for Flowmate, a task management tool for small teams. Boards, deadlines and team chat in one simple app. The site should look like a top modern SaaS product: dark, sharp, clean, with a bento grid of features and real product UI mockups instead of abstract shapes.

**Audience:** founders, team leads and freelancers who are tired of messy chats and spreadsheets.

**Personality:** smart, clean, fast, modern.

**Key message:** "All your team's work in one calm place."

**What makes it stand out:** product UI shown right away, honest pricing and a short path to "Start free".

## 4. Pages

### Landing (single page)
- Hero: headline, subtext, "Start free" and "Book a demo" buttons, product UI mockup
- Logos strip of fictional customer companies
- Features as a bento grid (boards, deadlines, team chat, files, mobile app, integrations)
- How it works in 3 steps
- Integrations
- Testimonials
- Pricing: Free / Team / Business with monthly / yearly toggle
- FAQ
- Final call to action
- Footer

### Demo (`/demo`)
- Demo request form: name, work email, company, team size, comment
- Success state after submit

### Waitlist / Sign up (`/start`)
- Simple form: email, team name
- Success state after submit

### Changelog (`/changelog`)
- List of product updates by date

### 404
- Styled not-found page

## 5. Key Components

- Header with sticky navigation, theme toggle and "Start free" button
- Footer with product links and social
- Bento feature card, product mockup frame, pricing card with toggle, testimonial card, FAQ accordion, changelog entry
- Demo and sign-up forms (Netlify Forms)

## 6. Content & Assets

- Fictional but realistic content: 6–8 features, 3 plans in USD, 8 FAQ items, 5 changelog entries, 6 testimonials
- Product UI mockups built in HTML/CSS (no stock images of dashboards)
- No real brand names or logos (customer logos are fictional)

## 7. Definition of Done

- [ ] All sections and pages from section 4 are built
- [ ] Pricing toggle and theme toggle work
- [ ] Responsive: 360px, 768px, 1280px, 1920px
- [ ] Lighthouse 95+ (Performance, Accessibility, Best Practices, SEO)
- [ ] Meta title, description, Open Graph image and favicon on every page
- [ ] Forms submit to Netlify Forms and show a success state
- [ ] No placeholder text left
- [ ] Live link added to `README.md`

## 8. Rules for the AI

1. Read `docs/design.md` before writing any code and follow it strictly.
2. Build one section at a time and wait for review before moving on.
3. Do not add pages or features that are not in this brief.
4. Write real content for the fictional brand, never placeholders.
5. Keep components reusable (`src/components/`) and content in data files.
