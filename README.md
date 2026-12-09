# KeyNetStudio portfolio

A single-page, dark-themed portfolio site for Kennu Justin P. Ursabia (KeyNetStudio), an Information Technology student in Davao City, Philippines. It is a Next.js 16 static export (TypeScript, CSS modules, no backend), covering an animated hero, About, Projects (KiloTap), Certifications, Skills and Contact. Content lives in one file, `src/content/site.ts`. The design rationale is in `docs/keynetstudio-portfolio-design.md`.

## Requirements

- Node.js 20.9 or newer. Next.js 16 documents this as its minimum (the Next.js installation guide, and `next/package.json` has `"engines": { "node": ">=20.9.0" }`). This project's `package.json` sets no `engines` of its own. Development so far used a newer Node release.
- npm (ships with Node).

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:3000
npm run test       # Vitest (run once)
npm run build      # static export to out/
npx serve out      # preview the built site locally (any static server works)
```

`npm run build` writes the finished site to `out/`. That folder is git-ignored; do not commit it.

`NEXT_PUBLIC_SITE_URL` sets the absolute site URL used for metadata, `sitemap.xml`, `robots.txt` and the social preview. If unset it falls back to `http://localhost:3000` for local work. On Cloudflare Pages (where `CF_PAGES=1`) an unset or empty value makes the build fail with a clear error instead, so a deploy can never silently publish localhost URLs (see `src/lib/siteUrl.ts`).

## Project structure

```
src/app/               pages, layout/metadata, sitemap.ts, robots.ts
src/components/        Hero, Nav, About, Projects, ProjectCard, Skills, Contact, Reveal, Logo, ...
src/content/site.ts    ALL editable content (copy, projects, certifications, skills, links)
src/brand/             generated logo paths (paths.ts), do not edit by hand
src/lib/               siteUrl, contrast helpers
src/styles/tokens.css  colour and spacing tokens
public/brand/          logo SVGs (badge, badge-mono, lockup-dark, lockup-light)
public/                favicons, apple-touch-icon, og-image.png
scripts/export-brand.mjs   regenerates the brand kit
docs/                  design doc, brand-preview.png
```

## Editing content

Everything is in `src/content/site.ts`. Tests in `src/content/site.test.ts` guard the shape.

### Add a project

Add an object to `site.projects`. The `Project` type is:

```ts
type Project = {
  slug: string;                       // unique, URL-safe
  name: string;
  status: "in-progress" | "shipped";
  summary: string;
  facts: string[];                    // short factual bullets
  stack: string[];
  repoUrl?: string;                   // optional public repository
  screenshots: { src: string; alt: string }[];
};
```

Example with obviously fake values:

```ts
{
  slug: "example-project",
  name: "Example Project",
  status: "shipped",
  summary: "One sentence describing what Example Project does.",
  facts: ["Fact one", "Fact two"],
  stack: ["Example Stack"],
  repoUrl: "https://github.com/example-user/example-project",
  screenshots: [{ src: "/screens/example-1.png", alt: "Describe the screenshot" }],
}
```

Only claim features that are real. For KiloTap, the YOLO/MobileNet deep-learning models, chat, push notifications, offline mode and maps routing are deliberately NOT claimed.

### Add screenshots

Put image files in `public/` (for example `public/screens/kilotap-1.png`) and add `{ src: "/screens/kilotap-1.png", alt: "..." }` entries to the project's `screenshots`. Every screenshot needs meaningful alt text. `src/components/ProjectCard.tsx` renders each image with placeholder `width={270} height={560}`; adjust those to the real aspect ratio of your images to avoid layout shift or distortion.

### Add a certification

Add to `site.certifications`: `{ name: "Example Certification", issuer: "Certiport", date: "Mon YYYY" }`. The `issuer` type is currently the literal `"Certiport"`; widen the `Certification` type if you add another issuer.

### Change skills

Edit `site.skills`, a record of group name to list of skills (for example `Web: ["HTML and CSS", "React"]`). Add or rename groups freely.

### Set the LinkedIn URL

`site.links.linkedin` holds the full profile URL (set on 10 December 2026). If it is ever empty, the link is hidden entirely.

When you change the URL, update the one assertion in `src/content/site.test.ts` ("has the owner's links and keeps the email split") that checks the exact value. The Contact tests pass their links explicitly, so they do not depend on the real value.

## Brand notes

- Regenerate everything with `node scripts/export-brand.mjs` (add `--preview` to also write `docs/brand-preview.png`). Outputs are committed; re-run only when the drawing changes.
- It produces: `public/brand/badge.svg`, `badge-mono.svg`, `lockup-dark.svg`, `lockup-light.svg`, the favicons (`public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`), `public/og-image.png` (social preview) and `src/brand/paths.ts`.
- Colours: ink `#111214`, paper `#efebe4`, gold `#a98a57`, light gold `#c4a574`.
- The logo letters are outlined to SVG paths from the Inter typeface at build time, so no font file is shipped.

## Accessibility and motion

- Scroll reveals are CSS-only and are skipped when the visitor's OS asks for reduced motion.
- Lighthouse (mobile, Edge headless, `out/` served with `npx serve`, 1 December 2026): Performance 99, Accessibility 100, Best Practices 100, SEO 100. The automated colour-contrast audit passes: the hero fills the first screen (its height is `100svh` minus the `--nav-h` nav token), so the Projects section starts at or below the fold and nothing sits in the 200px reveal band at scroll 0. Static token contrast is also covered by tests (`src/lib/contrast.test.ts`). Performance varies a little between runs; a server without gzip scores lower.
- The sticky nav bar height is the `--nav-h` token in `src/styles/tokens.css`; the hero height and anchor scroll offsets are derived from it, so change it in one place.

## Privacy

- The email address is assembled at runtime from `site.links.emailParts` and never appears in the served HTML (the server output shows a fallback sentence instead).
- No phone number anywhere, no contact form, no backend.
- No analytics and no cookies.
- The dental clinic project is intentionally not on the site until the clinic gives written permission.

## Credits and licences

The logo letters were outlined from Inter (SIL Open Font License 1.1) at build time via `@fontsource/inter`; no font file ships with the site.

## Deploy to Cloudflare Pages (free plan)

These steps are for the site owner. Nothing has been pushed anywhere yet: the project is currently a local git repository only, and no accounts or services are connected. No secrets are needed.

1. **Create a GitHub repository and push this project.** This is your action. Create an empty repository on GitHub, add it as a remote and push the `main` branch. Review what you are publishing first (`out/` and `node_modules/` are already git-ignored).

   > **Warning: read this before you push.**
   > (a) The git history already contains your email address: earlier doc and test commits spelled it out, and every commit carries the author email from the local git config. Decide first whether to rewrite the history or start a fresh repository from the current tree (the current files contain the address only as split parts in `src/content/site.ts`). For future commits consider GitHub's noreply commit email (`<id>+<username>@users.noreply.github.com`, shown in GitHub Settings, Emails) and set it with `git config user.email`.
   > (b) If the repository is public, that address is public, in the history and in every clone.
2. **Create the Pages project.** In the Cloudflare dashboard go to Workers & Pages, create a Pages project, connect the GitHub repository, and set build command `npm run build` and build output directory `out`.
3. **Set environment variables** (Settings, Environment variables, for Production):
   - `NEXT_PUBLIC_SITE_URL`: the final site URL with no trailing path, for example the `https://<project>.pages.dev` address after the first deploy, later your custom domain. Changing it requires a rebuild. **If it is missing the build fails on Cloudflare** (the error names the variable) rather than publishing localhost URLs.
   - `NODE_VERSION`: a version satisfying this project's requirement, for example `22` (anything 20.9 or newer).
4. **After the first deploy, verify:**
   - the page loads;
   - the opening reveal runs;
   - reduced motion is respected (turn on the OS "reduce motion" setting and reload);
   - the email appears only after the page loads;
   - `view-source:` of the page contains no email address;
   - `/sitemap.xml` and `/robots.txt` list the correct URL;
   - the social preview image shows when the link is shared or inspected in a preview tool.
5. **Add a custom domain later.** In the Pages project open Custom domains and follow Cloudflare's flow, then update `NEXT_PUBLIC_SITE_URL` to the new domain and trigger a redeploy so metadata, sitemap and robots use it.

## Hosting terms (checked 1 December 2026)

What I could verify from official Cloudflare documentation:

- Pages Free plan limits (https://developers.cloudflare.com/pages/platform/limits/): 500 builds per month, 1 concurrent build, 20-minute build timeout, 20,000 files per site, 25 MiB maximum per file, 100 custom domains per project, 100 projects per account.
- That page makes no statement about commercial use. Cloudflare's service-specific terms (https://www.cloudflare.com/service-specific-terms-application-services/) were checked and did not show a commercial-use restriction for static Pages sites. They do say non-Enterprise customers may be limited if they serve video or a disproportionate share of large non-HTML files through the CDN on a free plan, which does not apply to this small portfolio.
- The Cloudflare Next.js static export guide (https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) confirms the build command and the `out` output directory.

Confidence: moderate for the limits above (read from the official docs, fetched via a summarising tool, not read line by line). Low for the question of commercial use: I could not find an explicit statement either way and did not locate or read the full Cloudflare Terms of Service. Before relying on the free plan for paid client work, read Cloudflare's current Terms of Service and Pages pricing pages yourself. Limits and terms change; re-check periodically.

## Open items before launch

Matches section 12 of the design doc and the plan's "Still needed from the owner".

- [x] LinkedIn profile URL: set in `src/content/site.ts` on 10 December 2026.
- [ ] KiloTap screenshots (owner asked for a reminder later), and confirmation of which KiloTap features are real (the YOLO/MobileNet models, chat, push, offline mode and maps routing are NOT claimed on the site).
- [x] Tagline, subline and bio wording approved by the owner on 10 December 2026.
- [x] Logo drawings approved by the owner on 10 December 2026 (`docs/brand-preview.png`).
- [x] Public email: the owner chose to show the main Gmail address (stored split in `emailParts`; it is assembled in the browser, never written in the page HTML).
- [x] Availability line and "Part-time IT support" wording approved by the owner on 10 December 2026. No certificate verify links (Certiport issues the credentials).
- [x] Resume approved by the owner on 10 December 2026 (`public/resume.pdf`, source `resume/resume.html`). To rebuild after editing the HTML: `msedge --headless --no-pdf-header-footer --print-to-pdf=public/resume.pdf resume/resume.html` (any Chromium browser works). Keep phone numbers and the email address out of the PDF, because it is a public file.
- [ ] Optional: a headshot photo.
- [ ] Clinic permission, in writing, before any future dental clinic case study.
