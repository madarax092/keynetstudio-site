# KeyNetStudio: brand and portfolio website design

Date: 2026-12-01. Owner: Kennu Justin P. Ursabia (Davao City, Philippines).
Status: draft for approval. Marked **[my call]** = decided by the writer, not yet confirmed by the owner.

## 1. Intent and the why

Kennu is a BS IT student (expected 2027) and part-time IT staff at a dental clinic, who wants to be hired or messaged as a **web or full-stack developer**. He wants a brand, **KeyNetStudio**, and a portfolio website that makes a stranger (recruiter, employer, or client) feel within about a minute that he is professional, classy, bold, creative and modern, that "KeyNetStudio" is easy to remember, and that he is trustworthy and worth their time. The portfolio's job is to turn that impression into a message or a hire. Projects are evidence; the visitor should stay focused on his work.

Primary action for a visitor: contact him (message or hire).

## 2. Scope and order

Three pieces, done in this order, each brainstormed and built separately:
1. **Logo and brand kit** (this document defines the direction).
2. **Portfolio website** (this document defines the design).
3. **Projects/case studies** added over time (KiloTap first; dental clinic later). Real-time, problem-solving projects are future work and out of scope here, except that the site must make adding a case study easy.

Selling SaaS products to customers is **out of scope for now** (owner chose to focus on hire/message). The site should not block adding a "Products" area later.

## 3. Goals, non-goals, anti-goals

**Goals**
- Memorable, consistent brand across site, LinkedIn and GitHub.
- A fast, polished, dark site with purposeful motion and large visuals.
- KiloTap shown as the flagship case study with screenshots and a GitHub link.
- Clear, always-reachable contact path.
- Easy to add new case studies as plain content files.

**Non-goals (for now)**
- Accounts, payments, SaaS sign-up, a blog, a CMS, a custom backend.
- Showing any real clinic or patient data.

**Anti-goals (would make it a failure even if it works)**
- Glossy, neon, or gimmicky visuals (owner dislikes them).
- Motion that slows the site on a phone or cannot be turned off.
- Looking like a generic template, or a bloated site that loads slowly.
- Publishing the dental clinic's work without the clinic's OK.

## 4. Brand design (decided with the owner)

- **Mark:** a solid rounded-square badge with the initials "KN" cut out (owner chose direction B).
- **Wordmark:** heavy "KeyNet" with light, letter-spaced "STUDIO" and a small accent square (direction D).
- **Lockup:** badge + wordmark for headers and documents; badge alone for favicon, profile photo and tight spaces.
- **Colour:** charcoal and off-white with one **muted gold** accent (owner chose gold; owner dislikes glossy or neon). Reference values from the mockups, to be refined by the builder: ink #111214 to #17171a, paper #efebe4, gold #a98a57 (on dark backgrounds a lighter gold such as #c4a574).
- **Legibility rule [my call]:** gold on light backgrounds is low contrast, so use it for buttons (with dark text) and small accents; use a darker gold for text links on light backgrounds; on the dark site, light gold for accents and links. Body text must meet WCAG AA contrast.
- **Format [my call]:** SVG master files (full lockup, badge only, single-colour, light and dark versions), plus PNG exports and a favicon set.
- **Reference taste:** a grid of recent black-and-white geometric logo marks (bold letterforms, negative space).
- **Open conflict:** the owner's earlier LinkedIn banner notes describe a "KNS blue and charcoal" style. Recommendation: keep gold and update the LinkedIn banner to match. Owner to confirm.

## 5. Website design

### Look and feel (owner's words)
Dark look; great motion; a sense of polish; big visuals that let visitors focus on what the owner envisions. References the owner likes: hormachuelos.com (intro animation of a letter built from falling leaves, rolling number counters, scroll-revealed sections, hand-written lightweight JavaScript) and the Gigabyte GAMING A16 product page (dark cinematic look, big imagery, sticky section tabs, full-screen sections that change on scroll). **Borrow the structure and motion, not the glow, neon or gloss.**

### Opening screen (owner chose option A)
Centered layout on a dark charcoal background. Large KN badge as the focal point, tagline below, two buttons ("View projects" in gold, "Message me" outlined), a "scroll" cue. Sticky top bar with the wordmark on the left and tabs on the right: Projects, About, Skills, Contact (Contact highlighted in gold).

- Tagline is a **placeholder [my call]**: "I build web and mobile products that solve real problems." Subline: "Kennu Ursabia · Web & full-stack developer · Davao City".
- Opening animation **[my call]**: the KN badge assembles or reveals in a short sequence (about 1 to 2 seconds), echoing the reference intro, then the rest reveals. Must be skippable and disabled for visitors who prefer reduced motion.

### Page structure (single scrolling page) **[my call]**
1. Opening screen (above).
2. **Projects:** one large full-width section per project with a big visual. First: **KiloTap** (scrap trading and hauling mobile app; on-device deep learning with YOLOv8n and MobileNetV2; location-based dispatch routing with Google Maps; Kennu was the programmer). Shows screenshots and a GitHub link, plus a short problem / what I built / how it works write-up. A second slot is reserved for the dental clinic case study (see section 7).
3. **About:** short bio and photo, education (BS IT, University of Mindanao, expected 2027), current role (IT staff, part-time), and Certiport IT Specialist certifications.
4. **Skills:** grouped (languages: Java, Python, C++, PHP; web: HTML/CSS, React; mobile: Flutter; plus networking, cybersecurity, databases, troubleshooting).
5. **Contact:** easy ways to reach him (see open items), plus links to GitHub and LinkedIn.
Sticky tabs jump to each section.

### Motion
Purposeful and short: opening reveal, sections revealing on scroll, optional number counters (for example for certifications or project facts). No motion that blocks reading. Honour the system "reduce motion" setting. Test on a mid-range phone.

## 6. Constraints

- Free or very low-cost hosting; fast load, good Lighthouse scores, good SEO basics (title, description, social preview image).
- Works well on phones (hirers often look on mobile) and keyboards (accessibility).
- Content comes from the owner; do not invent numbers or claims about KiloTap or any job.
- The owner is a student and part-time staff: the site must be maintainable by him alone.

## 7. The dental clinic project and confidentiality

The owner is staff at the clinic and is building a three-part system there (marketing site, staff system, admin console; all still in planning, no code yet). He wants it in his portfolio under KeyNetStudio. Because he is the clinic's staff, the clinic probably owns the work. Design rules for the site:
- Get a short written OK from the clinic owner before publishing.
- Present it anonymously ("a multi-branch dental clinic") unless the clinic agrees to be named.
- Show design and decisions (diagrams, access rules, phases), never real data or screenshots containing real data; use fake-data demos only.
- The case study is added **after** the portfolio launches and only as work ships. The portfolio does not wait for it.

## 8. Approaches considered

1. **React (Next.js, static export) on free hosting (picked, revised after the owner's input).** Shows React skill directly, always-on and fast, no server to run or pay for. Animation with a React-friendly library (for example Framer Motion or GSAP). Trade-off: no backend of its own, so there is no contact form or admin page at launch.
2. **Astro static site (earlier pick, now second choice).** Content as simple files, very fast, free hosting; lighter than React but the site itself would not be in React. Still a valid fallback if Next.js proves too heavy.
3. **Laravel + React (Inertia), one app (rejected for now by the owner).** Real full-stack proof and room for a contact backend, admin and later SaaS, but it needs a paid PHP server (roughly 300 to 400 pesos a month). Free tiers either cannot run Laravel well (Vercel) or sleep when idle (Render), which hurts the first impression. The owner chose to avoid it unless it is free. Laravel stays the choice for real projects such as the dental system, shown as case studies and later live demos.
4. **Plain HTML/CSS/JS.** Simplest and cheapest; harder to manage as projects grow and less impressive to code reviewers.

Why option 1: the portfolio's job is trust and speed, it must cost nothing to run, and the owner wants React and Laravel skills shown. React is shown by the site itself; Laravel is shown through real projects.

**Hosting [my call]:** Cloudflare Pages free plan (static export of the Next.js site). It is always on, and its free plan allows commercial use, so it still works if KeyNetStudio takes paid clients. Vercel's free plan is non-commercial, so it is the fallback for personal use only. Terms and limits to be re-checked by the builder before launch.

## 9. Decided by the owner (as stated)

- Audience and action: hire or message him; SaaS later.
- Role: web or full-stack developer.
- Name: KeyNetStudio. Logo: badge (B) + wordmark (D). Accent: muted gold. Dark site.
- Opening screen: option A (centered KN badge).
- Content available now: KiloTap screenshots and GitHub link.

## 10. Left to the builder

- Final logo drawing and spacing, exact colour values and contrast checks, type choice (a clean modern sans; heavy for "KeyNet", light for "STUDIO").
- Animation details and library choice, performance budget, responsive layout.
- Project and file structure, hosting setup, domain wiring, analytics (if any), social preview image.
- Copywriting polish for tagline and project write-ups, using only facts the owner supplies.

## 10b. Calls added after the builder check **[my call]**

- **Logo ownership:** the builder draws the SVG masters (badge, lockup, single-colour, light/dark) and the owner signs off on the drawing before the hero animation and favicon are finalised. The logo is a prerequisite for the site's final polish, not a separate vendor.
- **Tagline, bio and photo:** ship with the placeholder tagline only after the owner approves wording; if no headshot is supplied, launch About without a photo slot.
- **Certifications:** use the exact Certiport IT Specialist names and dates from the owner's own LinkedIn notes (Cybersecurity, Network Security, Networking, HTML and CSS, Databases); no verification links unless the owner supplies them.
- **Skills:** grouped names only, no proficiency levels. Number counters, if used, show only real facts (for example certification count).
- **Analytics:** none at launch.
- **Hosting start:** launch on a free Cloudflare Pages address if no domain is ready; add the custom domain later.
- **LinkedIn banner and clinic permission** do not block the site build.

## 11. Answers from the owner (after the builder check)

- **Contact:** LinkedIn, email and GitHub links. Spam-safety approach **[my call]**: LinkedIn first; email shown through a small script (address not written in the page text) with a "copy email" button, using a separate address for the portfolio rather than the owner's main inbox; no phone number on the public site; no contact form at launch.
- **KiloTap:** still in progress. Present it honestly as "in progress" with screenshots and the GitHub link. The owner says documentation exists that states who it was built for; the writer has not found it (see open items).
- **Launch plan:** launch early and keep improving in public. First release: opening screen, KiloTap (in progress), About, Skills, Contact. Animation polish, further projects and the dental case study are added in later releases.
- **Domain:** add later. Start on a free Cloudflare Pages address.

## 12. Open items for the owner

- KiloTap screenshots (the repo has none in its top-level listing).
- Owner to confirm the KiloTap facts below before they are published.
- Public email: owner supplied his main Gmail address ([owner's email]). A separate portfolio-only address is still recommended to limit spam; owner to decide.

### KiloTap facts gathered from the public repo (github.com/madarax092/kilotap, read 2026-12-01; owner to confirm)

- Flutter (Dart) mobile app prototype for a two-sided recyclable scrap marketplace. Public repo, 182 commits, last commit Oct 26, 2026, no visible licence file.
- Users: sellers (households, small businesses) book scrap pickups; buyers (junk collectors) accept pickups and track earnings. Admin area for verifying collectors, moderation and reports.
- Stack per README: Flutter 3.x, Riverpod, go_router, Firebase (Auth, Firestore, Storage), Google sign-in. Repo About line mentions geolocation-based trading and hauling, on-device deep learning and a Haversine proximity algorithm.
- Not to be claimed until the owner confirms: the YOLOv8n/MobileNetV2 models (from his LinkedIn notes, not in the README), real-time chat, push notifications, offline outbox, Google Maps Routes (seen only in commit messages).
- Headshot photo and bio wording.
- Blue-versus-gold decision for LinkedIn banner consistency.
- Clinic permission for the case study (later release).
