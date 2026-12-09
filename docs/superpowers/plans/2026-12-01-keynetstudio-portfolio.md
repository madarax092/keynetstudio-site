# KeyNetStudio Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the KeyNetStudio brand kit and a fast, dark, single-page portfolio site that lets hirers contact Kennu, deployed free as static files.

**Architecture:** One Next.js (App Router, TypeScript) project exported as static files (`output: 'export'`). Page content lives in one typed data module so adding a project or certification is a data edit. Sections are small components; motion uses the `motion` package and is disabled when the visitor prefers reduced motion. No backend, no analytics.

**Tech Stack:** Next.js (static export), React, TypeScript, CSS variables + CSS modules, `motion` (Framer Motion), Vitest + React Testing Library, Cloudflare Pages (free plan).

**Spec:** `docs/keynetstudio-portfolio-design.md` (read it first; it holds the brand rules, the owner's answers and the open items).

**Project root:** a new folder `keynetstudio-site/` (the owner chooses its location; all paths below are relative to it).

## Global Constraints

- Colours (exact): ink `#111214`, paper `#efebe4`, gold `#a98a57`, light gold for dark backgrounds `#c4a574`, dark-surface line `#26272b`, muted text `#9a968d`.
- Look: dark charcoal site, muted gold accent, no gloss, no neon, no glow.
- Wordmark: heavy "KeyNet" + light letter-spaced "STUDIO"; badge: solid rounded square with "KN" cut out.
- Opening screen: centered layout (owner chose option A): large KN badge, tagline, buttons "View projects" (gold) and "Message me" (outlined), a scroll cue; sticky top bar with tabs Projects, About, Skills, Contact.
- Tagline text is a placeholder and must not ship as final without owner approval: "I build web and mobile products that solve real problems." Subline: "Kennu Ursabia · Web & full-stack developer · Davao City".
- Text contrast must meet WCAG AA (4.5:1 body, 3:1 large text).
- Motion must be skipped when `prefers-reduced-motion: reduce`; opening reveal about 1 to 2 seconds.
- No invented facts. KiloTap is shown as **in progress**; only these KiloTap claims are allowed until the owner confirms more: Flutter (Dart) mobile app; two-sided scrap marketplace (sellers book pickups, buyers/collectors accept them); Firebase backend; public GitHub repo `https://github.com/madarax092/kilotap`.
- Contact: LinkedIn, GitHub (`https://github.com/madarax092`) and email links. Email `[owner's email]` must not appear as plain text in the page HTML. No phone number anywhere. No contact form.
- No analytics, no cookies, no third-party scripts at launch.
- The dental clinic work is **not** shown in v1 (needs the clinic's written OK first).
- Hosting: Cloudflare Pages free plan; custom domain added later.
- Certifications (Certiport IT Specialist, newest first): Cybersecurity (Oct 2026), Network Security (Jul 2026), Networking (Dec 2025), HTML and CSS (May 2025), Databases (Mar 2025).
- Education: BS Information Technology, University of Mindanao (Matina Campus), expected 2027. Current role: IT staff (part-time) at a dental clinic (clinic not named).

## Review Focus

1. JavaScript disabled or slow: all section text is still in the HTML; the email area shows "Find me on LinkedIn and GitHub" instead of an empty gap. (Task 8)
2. Visitor prefers reduced motion: no animation runs and content is visible immediately. (Task 4)
3. A 320px-wide phone: no horizontal scrolling; sticky tabs still fit or scroll. (Task 2)
4. A project with no screenshots yet (KiloTap today): the card renders cleanly with no broken images. (Task 5)
5. A contact link with no URL yet (LinkedIn address not supplied): it is omitted, never rendered as a dead link. (Task 8)

---

### Task 1: Project scaffold, tokens and test setup

**Files:**
- Create: project via `create-next-app` (TypeScript, App Router, no Tailwind), `next.config.ts`, `vitest.config.ts`, `src/styles/tokens.css`, `src/lib/contrast.ts`, `src/lib/contrast.test.ts`, `.gitignore`

**Interfaces:**
- Produces: CSS variables `--ink --paper --gold --gold-light --line --muted` in `tokens.css`; `contrastRatio(fgHex: string, bgHex: string): number` in `src/lib/contrast.ts`.

- [ ] **Step 1: Scaffold** the Next.js app, set `output: 'export'` and `images: { unoptimized: true }` in `next.config.ts`, add Vitest + React Testing Library + jsdom, `npm run test` script, `git init`.
- [ ] **Step 2: Write failing test** `contrast.test.ts`: `contrastRatio('#ece8e0', '#111214') >= 7`; `contrastRatio('#c4a574', '#111214') >= 4.5`; `contrastRatio('#9a968d', '#111214') >= 4.5`; `contrastRatio('#a98a57', '#efebe4') < 4.5` (documents why gold is not used for text on light).
- [ ] **Step 3: Run** `npm run test` — expect FAIL (function undefined).
- [ ] **Step 4: Implement** `contrastRatio` using the WCAG relative-luminance formula; add `tokens.css` with the exact colours from Global Constraints and import it in `src/app/layout.tsx`.
- [ ] **Step 5: Run** `npm run test` — expect PASS; run `npm run build` — expect an `out/` folder.
- [ ] **Step 6: Commit** `chore: scaffold static Next.js site with tokens and tests`.

### Task 2: Layout shell and sticky tabs

**Files:**
- Create: `src/components/Nav.tsx`, `src/components/Nav.module.css`, `src/components/Nav.test.tsx`
- Modify: `src/app/page.tsx` (section anchors `projects`, `about`, `skills`, `contact`), `src/app/layout.tsx`

**Interfaces:**
- Produces: `<Nav />` (no props) rendering the wordmark link to `#top` and tabs linking to `#projects #about #skills #contact`; Contact tab styled with `--gold-light`.

- [ ] **Step 1: Write failing test** `Nav.test.tsx`: renders four links with `href` `#projects`, `#about`, `#skills`, `#contact`; wordmark text "KeyNet" and "STUDIO" present; nav is `position: sticky` via class.
- [ ] **Step 2: Run** — expect FAIL. **Step 3: Implement** `Nav` with a semantic `<nav aria-label="Primary">`; CSS: sticky top, dark surface, bottom border `--line`; at widths below 480px tabs stay on one row and scroll horizontally inside the bar (no page overflow). Smooth scroll via `scroll-behavior: smooth` guarded by `prefers-reduced-motion: no-preference`.
- [ ] **Step 4: Run** — expect PASS. **Step 5: Commit** `feat: sticky nav`.

### Task 3: Brand kit (logo files)

**Files:**
- Create: `public/brand/badge.svg`, `public/brand/lockup-dark.svg`, `public/brand/lockup-light.svg`, `public/brand/badge-mono.svg`, `public/favicon.svg`, `public/apple-touch-icon.png`, `public/og-image.png` (1200x630), `src/components/Logo.tsx`, `src/brand/brand.test.ts`

**Interfaces:**
- Produces: `<Logo variant="badge" | "lockup" size={number} />`; static files above. Masters are drawn from the approved mockups (200x200 viewBox: rounded square 156x156 at 22,22, radius 38, "KN" cut out; wordmark heavy + light "STUDIO" + small gold accent square).

- [ ] **Step 1: Write failing test** `brand.test.ts`: each SVG file exists, parses as XML, contains no `<text>` element (letters are outlined paths so no font is needed) and no colours outside the brand palette; `og-image.png` is 1200x630.
- [ ] **Step 2: Run** — expect FAIL. **Step 3: Draw the SVG masters** (outline the "KN" and wordmark letters; badge-mono is single colour; light and dark lockups swap ink and paper). Export PNGs from the SVGs with a script in `scripts/export-brand.mjs`.
- [ ] **Step 4: Owner sign-off:** show the drawings (render a preview page or image) and wait for approval before continuing; record any requested change.
- [ ] **Step 5: Run** tests — expect PASS. **Step 6: Commit** `feat: brand kit`.

### Task 4: Hero with opening reveal

**Files:**
- Create: `src/components/Hero.tsx`, `src/components/Hero.module.css`, `src/components/Hero.test.tsx`, `src/lib/useMotionOK.ts`

**Interfaces:**
- Consumes: `<Logo />` (Task 3), content from `src/content/site.ts` (Task 5: `site.tagline`, `site.subline`).
- Produces: `useMotionOK(): boolean` (false when `prefers-reduced-motion: reduce`); `<Hero />`.

- [ ] **Step 1: Write failing tests** `Hero.test.tsx`: shows tagline and subline text; "View projects" links to `#projects`; "Message me" links to `#contact`; with `matchMedia('(prefers-reduced-motion: reduce)')` mocked true, `useMotionOK()` is false and the hero content is present with no animation attributes (`data-animated="false"`).
- [ ] **Step 2: Run** — expect FAIL. **Step 3: Implement** the centered hero (badge ~92px+, tagline, two buttons, "SCROLL ↓" cue). Reveal with `motion`: badge scales/fades in over about 0.8s, then tagline and buttons stagger in (total ≤ 2s). When `useMotionOK()` is false, render final state immediately.
- [ ] **Step 4: Run** — expect PASS. **Step 5: Commit** `feat: hero with reduced-motion-safe reveal`.

### Task 5: Content module and Projects section (KiloTap)

**Files:**
- Create: `src/content/site.ts`, `src/content/site.test.ts`, `src/components/Projects.tsx`, `src/components/ProjectCard.tsx`, `src/components/Projects.module.css`, `src/components/Projects.test.tsx`

**Interfaces:**
- Produces: types `Project { slug; name; status: 'in-progress' | 'shipped'; summary; facts: string[]; stack: string[]; repoUrl?: string; screenshots: {src; alt}[] }`, `Certification { name; issuer: 'Certiport'; date: string }`, `Site { tagline; subline; projects: Project[]; certifications: Certification[]; skills: Record<string, string[]>; links: { github: string; linkedin?: string; emailParts: [string, string] } }`; `export const site: Site`; `<Projects projects={Project[]} />`; `<ProjectCard project={Project} />`.

- [ ] **Step 1: Write failing tests.** `site.test.ts`: exactly one project, slug `kilotap`, status `in-progress`, `repoUrl === 'https://github.com/madarax092/kilotap'`; certifications equal the five in Global Constraints in that order; no string in `site` contains "dental", "YOLO", "MobileNet", or a phone-number pattern. `Projects.test.tsx`: with zero screenshots the card renders no `<img>` and no broken-image placeholder; shows an "In progress" label; repo link has `rel="noopener noreferrer"`; with one screenshot it renders an `<img>` with its `alt`.
- [ ] **Step 2: Run** — expect FAIL. **Step 3: Implement** the data module with only the allowed KiloTap facts, and the section: one large full-width card per project with a big visual area (screenshots when present; otherwise a styled dark panel with the KiloTap name, no image), status chip, summary, facts list, stack chips, "View on GitHub" link. Section `id="projects"`.
- [ ] **Step 4: Run** — expect PASS. **Step 5: Commit** `feat: content module and projects section`.

### Task 6: About and Skills sections

**Files:**
- Create: `src/components/About.tsx`, `src/components/Skills.tsx`, `src/components/About.module.css`, `src/components/AboutSkills.test.tsx`
- Modify: `src/content/site.ts` (add `about: { heading; paragraphs: string[]; education: string; role: string }` and fill `skills`)

**Interfaces:**
- Consumes: `site.certifications`, `site.skills`.
- Produces: `<About />` (`id="about"`), `<Skills />` (`id="skills"`).

- [ ] **Step 1: Write failing tests:** About lists the education line from Global Constraints and all five certifications with their dates, newest first; no `<img>` with empty `src` when no photo is configured; Skills renders grouped headings (Languages: Java, Python, C++, PHP; Web: HTML and CSS, React; Mobile: Flutter; Other: Networking, Cybersecurity, Databases, Troubleshooting) and no proficiency percentages or star ratings.
- [ ] **Step 2: Run** — expect FAIL. **Step 3: Implement** both sections. Bio wording is a placeholder drawn from the owner's LinkedIn notes; mark with a `TODO(owner)` comment so it is not mistaken for approved copy.
- [ ] **Step 4: Run** — expect PASS. **Step 5: Commit** `feat: about and skills`.

### Task 7: Scroll reveals

**Files:**
- Create: `src/components/Reveal.tsx`, `src/components/Reveal.test.tsx`
- Modify: wrap each section's content in `<Reveal>` in `src/app/page.tsx`

**Interfaces:**
- Consumes: `useMotionOK()`.
- Produces: `<Reveal children />` that fades/slides content in once when it enters the viewport (IntersectionObserver); renders children fully visible immediately when `useMotionOK()` is false or `IntersectionObserver` is missing.

- [ ] **Step 1: Write failing tests:** with reduced motion mocked, children are visible (no `opacity: 0` style); without `IntersectionObserver` defined, children are visible.
- [ ] **Step 2: Run** — expect FAIL. **Step 3: Implement. Step 4: Run** — expect PASS. **Step 5: Commit** `feat: scroll reveals`.

### Task 8: Contact section

**Files:**
- Create: `src/components/Contact.tsx`, `src/components/ObfuscatedEmail.tsx`, `src/components/Contact.module.css`, `src/components/Contact.test.tsx`

**Interfaces:**
- Consumes: `site.links` (Task 5).
- Produces: `<Contact />` (`id="contact"`); `<ObfuscatedEmail parts={[string, string]} />` that assembles `parts[0] + '@' + parts[1]` only after mount.

- [ ] **Step 1: Write failing tests:** initial server-rendered HTML (use `renderToString`) does **not** contain `[owner's email]` or `mailto:`; it contains the fallback text "Find me on LinkedIn and GitHub" for the email area; after mount, a `mailto:` link and a "Copy email" button appear; clicking copy calls `navigator.clipboard.writeText` with the address; with `site.links.linkedin` undefined, no LinkedIn link renders (no `href="undefined"` or empty href); GitHub link `https://github.com/madarax092` is present.
- [ ] **Step 2: Run** — expect FAIL. **Step 3: Implement** the section: short invitation line, LinkedIn (only when set), GitHub, email (obfuscated), no phone, no form.
- [ ] **Step 4: Run** — expect PASS. **Step 5: Commit** `feat: contact section with obfuscated email`.

### Task 9: SEO, accessibility and performance pass

**Files:**
- Modify: `src/app/layout.tsx` (metadata: title "KeyNetStudio | Kennu Ursabia, Web & Full-Stack Developer", description, Open Graph image `/og-image.png`, icons), `src/app/page.tsx`
- Create: `public/robots.txt`, `src/app/sitemap.ts`, `src/app/page.test.tsx`

- [ ] **Step 1: Write failing test** `page.test.tsx`: page renders exactly one `<h1>`; sections appear in order hero, projects, about, skills, contact; every `<img>` has non-empty `alt`; every interactive element is reachable by keyboard (no `tabindex` > 0).
- [ ] **Step 2: Run** — expect FAIL. **Step 3: Implement** metadata, robots, sitemap (static), skip-to-content link, visible focus styles in gold.
- [ ] **Step 4: Run** tests — expect PASS. **Step 5: Manual checks** (record results in the commit message): `npm run build` succeeds and `out/index.html` contains the tagline text with JS disabled; open at 320px width and confirm no horizontal scroll; Lighthouse (mobile) Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.
- [ ] **Step 6: Commit** `feat: seo, accessibility and performance pass`.

### Task 10: Deploy to Cloudflare Pages (owner-assisted)

**Files:**
- Create: `README.md` (how to run, test, build, deploy; how to add a project or certification in `src/content/site.ts`)

- [ ] **Step 1:** Owner creates a GitHub repo for the site and pushes (outward-facing; the owner does this or approves each step). **Step 2:** Owner connects the repo to Cloudflare Pages with build command `npm run build` and output directory `out`. **Step 3:** Verify the live `*.pages.dev` URL loads, opening reveal works, reduced motion is respected, email appears only after the page loads. **Step 4:** Re-check Cloudflare's current free-plan terms for commercial use and record the result in `README.md`.
- [ ] **Step 5: Commit** `docs: readme and deploy notes`.

---

## Still needed from the owner before launch

- LinkedIn profile URL (the link is hidden until supplied).
- KiloTap screenshots, and confirmation of which extra KiloTap features are real.
- Approval of the tagline, bio wording and logo drawings.
- Decision: keep the main Gmail address public or use a separate portfolio address.
- Optional: headshot photo.

## Self-review notes

Spec coverage: brand kit (Task 3), dark look and tokens (1), tabs (2), centered hero with reveal and reduced motion (4), KiloTap project with honest status (5), About/Certifications/Skills (6), scroll motion (7), contact with spam-safe email and omitted missing links (8), SEO/accessibility/performance (9), free hosting and later domain (10). Dental case study, SaaS, accounts, analytics, contact form and backend are intentionally absent per the spec. Types are consistent across tasks (`Site`, `Project`, `Certification`, `useMotionOK`).
