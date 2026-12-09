// Generates the KeyNetStudio brand kit from the OFL-licensed Inter font.
// Letters are outlined to SVG paths with opentype.js, so no shipped file needs a font.
//
//   node scripts/export-brand.mjs            -> public/brand/*.svg, favicons, og-image, src/brand/paths.ts
//   node scripts/export-brand.mjs --preview  -> also docs/brand-preview.png
//
// Outputs are committed; re-run only when the drawing changes.
import opentype from "opentype.js";
import sharp from "sharp";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const out = (...p) => path.join(root, ...p);

const INK = "#111214";
const PAPER = "#efebe4";
const GOLD = "#a98a57";
const GOLD_LIGHT = "#c4a574";

const font = (w) => {
  const buf = readFileSync(out("node_modules", "@fontsource", "inter", "files", `inter-latin-${w}-normal.woff`));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const black = font(900);
const extraBold = font(800);
const light = font(300);

const r = (n) => Math.round(n * 100) / 100;

/** Lay out `text` glyph by glyph (kerning + tracking in em) and return its outline. */
function setText(f, text, size, trackingEm = 0, x = 0, baseline = 0) {
  const scale = size / f.unitsPerEm;
  // Plain cmap lookup: these strings need no shaping, and opentype.js chokes on Inter's ccmp lookups.
  const glyphs = [...text].map((c) => f.charToGlyph(c));
  const commands = [];
  let pen = x;
  glyphs.forEach((g, i) => {
    commands.push(...g.getPath(pen, baseline, size).commands);
    pen += g.advanceWidth * scale;
    if (i < glyphs.length - 1) pen += f.getKerningValue(g, glyphs[i + 1]) * scale + trackingEm * size;
  });
  const p = new opentype.Path();
  p.commands = commands;
  return p;
}

function shift(p, dx, dy) {
  const q = new opentype.Path();
  q.commands = p.commands.map((c) => {
    const n = { ...c };
    for (const k of ["x", "y", "x1", "y1", "x2", "y2"]) {
      if (k in n) n[k] += k.startsWith("x") ? dx : dy;
    }
    return n;
  });
  return q;
}

const bbox = (p) => p.getBoundingBox();
const d = (p) => p.toPathData(2);
const rectPath = (x, y, w, h) => `M${r(x)} ${r(y)}H${r(x + w)}V${r(y + h)}H${r(x)}Z`;
function roundRectPath(x, y, w, h, rad) {
  const k = rad * 0.4477; // circular-arc cubic approximation (1 - 0.5523)
  return [
    `M${r(x + rad)} ${r(y)}`,
    `H${r(x + w - rad)}`,
    `C${r(x + w - k)} ${r(y)} ${r(x + w)} ${r(y + k)} ${r(x + w)} ${r(y + rad)}`,
    `V${r(y + h - rad)}`,
    `C${r(x + w)} ${r(y + h - k)} ${r(x + w - k)} ${r(y + h)} ${r(x + w - rad)} ${r(y + h)}`,
    `H${r(x + rad)}`,
    `C${r(x + k)} ${r(y + h)} ${r(x)} ${r(y + h - k)} ${r(x)} ${r(y + h - rad)}`,
    `V${r(y + rad)}`,
    `C${r(x)} ${r(y + k)} ${r(x + k)} ${r(y)} ${r(x + rad)} ${r(y)}`,
    "Z",
  ].join("");
}

// ---------------------------------------------------------------- badge
// Master geometry (200x200): rounded square 156x156 at 22,22, radius 38.
const B = { x: 22, y: 22, size: 156, radius: 38 };

/**
 * Lay out "KN" plus its accent bar centred in a square box. Returns the letters + accent as path data.
 * Each Inter glyph is a single non-overlapping contour, so an even-odd fill gives a clean knockout.
 */
function knMark({ x, y, size, fontSize, gap, accentW, accentH, accentGap }) {
  // Tight, but the K's leg must not touch the N's stem (they would merge at small sizes),
  // so the visible K-to-N gap is set directly rather than as a tracking value.
  const s = fontSize / black.unitsPerEm;
  const K = black.charToGlyph("K");
  const N = black.charToGlyph("N");
  const natural = (K.advanceWidth - K.getBoundingBox().x2 + N.getBoundingBox().x1 + black.getKerningValue(K, N)) * s;
  let kn = setText(black, "KN", fontSize, (gap - natural) / fontSize);
  const b0 = bbox(kn);
  const groupH = b0.y2 - b0.y1 + accentGap + accentH;
  // Optical centre: the group sits 1 unit high so it does not feel bottom-heavy.
  const top = y + (size - groupH) / 2 - size / 156;
  kn = shift(kn, x + (size - (b0.x2 - b0.x1)) / 2 - b0.x1, top - b0.y1);
  const b = bbox(kn);
  // Accent: a cursor-like bar under the N, right-aligned to its right stem. It is clearly wider
  // than the stem so it reads as a deliberate underscore rather than the dot of a "!".
  const accent = rectPath(b.x2 - accentW, b.y2 + accentGap, accentW, accentH);
  return { letters: d(kn), accent, box: b };
}

// Master badge (200x200 file, mockup geometry).
const master = knMark({ ...B, fontSize: 80, gap: 5, accentW: 32, accentH: 9, accentGap: 10 });
// Single even-odd path: square minus letters minus accent = true knockout.
const badgeD = `${roundRectPath(B.x, B.y, B.size, B.size, B.radius)}${master.letters}${master.accent}`;
// The same badge cropped to its square (lockups and the React component).
const cropped = knMark({ x: 0, y: 0, size: B.size, fontSize: 80, gap: 5, accentW: 32, accentH: 9, accentGap: 10 });
const badgeCroppedD = `${roundRectPath(0, 0, B.size, B.size, B.radius)}${cropped.letters}${cropped.accent}`;
const knW = master.box.x2 - master.box.x1;
const knH = master.box.y2 - master.box.y1;

// ---------------------------------------------------------------- wordmark (lockup units: badge = 156 tall)
const W = {
  gap: 34, // badge to wordmark
  keySize: 62,
  keyTrack: -0.02,
  studioSize: 25,
  studioTrack: 0.3,
  lineGap: 17, // KeyNet baseline to STUDIO cap top
};
let keynet = setText(extraBold, "KeyNet", W.keySize, W.keyTrack);
let studio = setText(light, "STUDIO", W.studioSize, W.studioTrack);
const kb = bbox(keynet);
const sb = bbox(studio);
const capKey = extraBold.tables.os2.sCapHeight * (W.keySize / extraBold.unitsPerEm);
const capStudio = light.tables.os2.sCapHeight * (W.studioSize / light.unitsPerEm);
const blockH = capKey + W.lineGap + capStudio; // cap-top of KeyNet to baseline of STUDIO
const textX = B.size + W.gap;
const keyBaseline = (B.size - blockH) / 2 + capKey;
const studioBaseline = keyBaseline + W.lineGap + capStudio;
keynet = shift(keynet, textX - kb.x1, keyBaseline);
studio = shift(studio, textX - sb.x1, studioBaseline);
const kbF = bbox(keynet);
// Gold accent square: a square full stop after "KeyNet", sitting on the baseline.
const dot = W.keySize * 0.15;
const goldDot = { x: r(kbF.x2 + W.keySize * 0.05), y: r(keyBaseline - dot), w: r(dot), h: r(dot) };
const sbF = bbox(studio);
const lockupW = Math.ceil(Math.max(goldDot.x + goldDot.w, sbF.x2));
const lockupH = B.size;

// ---------------------------------------------------------------- SVG builders
const svg = (vb, w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" role="img" aria-label="KeyNetStudio">${body}</svg>\n`;

const badgeSvg = (fill) => svg("0 0 200 200", 200, 200, `<path fill="${fill}" fill-rule="evenodd" d="${badgeD}"/>`);

const lockupBody = (fg, accentFill) =>
  `<path fill="${fg}" fill-rule="evenodd" d="${badgeCroppedD}"/>` +
  `<path fill="${fg}" d="${d(keynet)}"/>` +
  `<path fill="${fg}" d="${d(studio)}"/>` +
  `<rect fill="${accentFill}" x="${goldDot.x}" y="${goldDot.y}" width="${goldDot.w}" height="${goldDot.h}"/>`;
const lockupSvg = (fg, accentFill) =>
  svg(`0 0 ${lockupW} ${lockupH}`, lockupW, lockupH, lockupBody(fg, accentFill));

// Favicon: a small-size drawing of the badge. The ink square fills the whole frame (no margin to
// waste at 16px) and the letters are drawn in paper rather than knocked out, so the mark reads on
// both light and dark tab strips (a knockout would show the dark strip through the letters).
// Letters are larger and the K-N gap and accent are heavier so they survive 16px.
const fav = knMark({ x: 0, y: 0, size: 156, fontSize: 88, gap: 8, accentW: 36, accentH: 13, accentGap: 11 });
const faviconSvg = svg(
  "0 0 156 156",
  32,
  32,
  `<path fill="${INK}" d="${roundRectPath(0, 0, 156, 156, 34)}"/>` +
    `<path fill="${PAPER}" d="${fav.letters}${fav.accent}"/>`,
);

// ---------------------------------------------------------------- write
mkdirSync(out("public", "brand"), { recursive: true });
const files = {
  "public/brand/badge.svg": badgeSvg(INK),
  "public/brand/badge-mono.svg": badgeSvg(INK),
  "public/brand/lockup-light.svg": lockupSvg(INK, GOLD),
  "public/brand/lockup-dark.svg": lockupSvg(PAPER, GOLD_LIGHT),
  "public/favicon.svg": faviconSvg,
};
for (const [f, s] of Object.entries(files)) writeFileSync(out(f), s);

const paths = `// GENERATED by scripts/export-brand.mjs from Inter (OFL). Do not edit by hand.
export const BADGE = {
  /** Badge cropped to its rounded square. Even-odd fill: letters and accent are knocked out. */
  viewBox: "0 0 ${B.size} ${B.size}",
  width: ${B.size},
  height: ${B.size},
  d: ${JSON.stringify(badgeCroppedD)},
} as const;

export const LOCKUP = {
  viewBox: "0 0 ${lockupW} ${lockupH}",
  width: ${lockupW},
  height: ${lockupH},
  /** The cropped badge sits at the origin; same outline as BADGE.d. */
  badge: BADGE.d,
  keynet: ${JSON.stringify(d(keynet))},
  studio: ${JSON.stringify(d(studio))},
  accent: ${JSON.stringify(goldDot)},
} as const;
`;
mkdirSync(out("src", "brand"), { recursive: true });
writeFileSync(out("src", "brand", "paths.ts"), paths);

// PNGs
await sharp(Buffer.from(faviconSvg), { density: 72 * (32 / 32) })
  .resize(32, 32)
  .png()
  .toFile(out("public", "favicon-32.png"));

// Apple touch icon: opaque ink field (iOS masks its own corners) with the paper badge.
const appleSvg = svg(
  "0 0 200 200",
  180,
  180,
  `<rect fill="${INK}" width="200" height="200"/><path fill="${PAPER}" fill-rule="evenodd" d="${badgeD}"/>`,
);
await sharp(Buffer.from(appleSvg), { density: 300 }).resize(180, 180).png().toFile(out("public", "apple-touch-icon.png"));

// OG image: ink field, centred dark lockup.
const ogH = 150;
const ogW = (lockupW / lockupH) * ogH;
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="${INK}"/><svg x="${r((1200 - ogW) / 2)}" y="${r((630 - ogH) / 2)}" width="${r(ogW)}" height="${ogH}" viewBox="0 0 ${lockupW} ${lockupH}">${lockupBody(PAPER, GOLD_LIGHT)}</svg></svg>`;
await sharp(Buffer.from(ogSvg)).png().toFile(out("public", "og-image.png"));

console.log("brand kit written", { lockupW, lockupH, goldDot, knW: r(knW), knH: r(knH) });

// ---------------------------------------------------------------- preview (not shipped)
if (process.argv.includes("--preview")) {
  const fav16 = await sharp(Buffer.from(faviconSvg)).resize(16, 16).png().toBuffer();
  const fav32 = await sharp(Buffer.from(faviconSvg)).resize(32, 32).png().toBuffer();
  const up = (buf, s) =>
    sharp(buf).resize(s, s, { kernel: "nearest" }).png().toBuffer();
  const lh = 112;
  const lw = Math.round((lockupW / lockupH) * lh);
  const prev = `<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="900">
  <rect width="1400" height="900" fill="#d8d4cc"/>
  <rect x="20" y="20" width="420" height="420" fill="${PAPER}"/>
  <svg x="30" y="30" width="400" height="400" viewBox="0 0 200 200"><path fill="${INK}" fill-rule="evenodd" d="${badgeD}"/></svg>
  <rect x="460" y="20" width="920" height="200" fill="${INK}"/>
  <svg x="${460 + (920 - lw) / 2}" y="${20 + (200 - lh) / 2}" width="${lw}" height="${lh}" viewBox="0 0 ${lockupW} ${lockupH}">${lockupBody(PAPER, GOLD_LIGHT)}</svg>
  <rect x="460" y="240" width="920" height="200" fill="${PAPER}"/>
  <svg x="${460 + (920 - lw) / 2}" y="${240 + (200 - lh) / 2}" width="${lw}" height="${lh}" viewBox="0 0 ${lockupW} ${lockupH}">${lockupBody(INK, GOLD)}</svg>
  <rect x="20" y="460" width="420" height="420" fill="${INK}"/>
  <svg x="30" y="470" width="400" height="400" viewBox="0 0 200 200"><path fill="${PAPER}" fill-rule="evenodd" d="${badgeD}"/></svg>
  <rect x="460" y="460" width="460" height="420" fill="${INK}"/>
  <rect x="920" y="460" width="460" height="420" fill="#ffffff"/>
</svg>`;
  const comps = [];
  // favicon 16 and 32 enlarged (nearest neighbour) on dark and light, plus actual size
  for (const [bx] of [[460], [920]]) {
    comps.push({ input: await up(fav16, 192), left: bx + 30, top: 500 });
    comps.push({ input: await up(fav32, 192), left: bx + 240, top: 500 });
    comps.push({ input: fav16, left: bx + 30, top: 740 });
    comps.push({ input: fav32, left: bx + 80, top: 732 });
    comps.push({ input: await sharp(Buffer.from(appleSvg)).resize(90, 90).png().toBuffer(), left: bx + 240, top: 720 });
  }
  mkdirSync(out("docs"), { recursive: true });
  await sharp(Buffer.from(prev)).composite(comps).png().toFile(out("docs", "brand-preview.png"));
  console.log("preview written to docs/brand-preview.png");
}
