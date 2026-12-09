// @vitest-environment node
import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";

const root = path.resolve(__dirname, "..", "..");
const pub = (p: string) => path.join(root, "public", p);

const SVGS = [
  "brand/badge.svg",
  "brand/badge-mono.svg",
  "brand/lockup-light.svg",
  "brand/lockup-dark.svg",
  "favicon.svg",
];
const PALETTE = new Set(["#111214", "#efebe4", "#a98a57", "#c4a574"]);
const { DOMParser } = new JSDOM("").window;

function pngSize(file: string) {
  const buf = readFileSync(file);
  // PNG signature (8 bytes), then IHDR chunk: length(4) "IHDR"(4) width(4) height(4)
  expect(buf.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  expect(buf.subarray(12, 16).toString("ascii")).toBe("IHDR");
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

describe("brand SVG files", () => {
  for (const file of SVGS) {
    describe(file, () => {
      const full = pub(file);

      it("exists", () => {
        expect(existsSync(full)).toBe(true);
      });

      it("parses as XML with an <svg> root", () => {
        const src = readFileSync(full, "utf8");
        const doc = new DOMParser().parseFromString(src, "image/svg+xml");
        expect(doc.getElementsByTagName("parsererror").length).toBe(0);
        expect(doc.documentElement.nodeName).toBe("svg");
      });

      it("contains no <text> element and no external font reference", () => {
        const src = readFileSync(full, "utf8");
        expect(src).not.toMatch(/<text[\s>]/i);
        expect(src).not.toMatch(/font-family|@font-face|<style|url\(/i);
      });

      it("uses only brand palette colours", () => {
        const src = readFileSync(full, "utf8");
        const hexes = src.match(/#[0-9a-fA-F]{3,8}\b/g) ?? [];
        expect(hexes.length).toBeGreaterThan(0);
        for (const h of hexes) expect(PALETTE).toContain(h.toLowerCase());
        const paints = [...src.matchAll(/\b(?:fill|stroke|stop-color|color)\s*[=:]\s*"?([^";\s>]+)/g)].map(
          (m) => m[1].toLowerCase(),
        );
        for (const p of paints) {
          expect(PALETTE.has(p) || p === "none" || p === "transparent").toBe(true);
        }
        expect(src).not.toMatch(/Gradient|filter/i);
      });
    });
  }

  it("badge-mono uses a single colour, pure ink", () => {
    const src = readFileSync(pub("brand/badge-mono.svg"), "utf8");
    const hexes = new Set((src.match(/#[0-9a-fA-F]{6}\b/g) ?? []).map((h) => h.toLowerCase()));
    expect([...hexes]).toEqual(["#111214"]);
  });
});

describe("brand PNG files", () => {
  it("og-image.png is 1200x630", () => {
    expect(pngSize(pub("og-image.png"))).toEqual({ width: 1200, height: 630 });
  });

  it("apple-touch-icon.png is 180x180", () => {
    expect(pngSize(pub("apple-touch-icon.png"))).toEqual({ width: 180, height: 180 });
  });

  it("favicon-32.png is 32x32", () => {
    expect(pngSize(pub("favicon-32.png"))).toEqual({ width: 32, height: 32 });
  });
});

describe("generated sources", () => {
  it("writes src/brand/paths.ts", () => {
    expect(existsSync(path.join(root, "src", "brand", "paths.ts"))).toBe(true);
  });

  it("removes the default scaffold favicon.ico", () => {
    expect(existsSync(path.join(root, "src", "app", "favicon.ico"))).toBe(false);
  });
});
