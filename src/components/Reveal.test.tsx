import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { renderToString } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Reveal } from "./Reveal";

// import.meta.url is not a file: URL under this vitest/jsdom setup, so resolve from the repo root (vitest cwd).
const cssPath = resolve(process.cwd(), "src/components/Reveal.module.css");

type Block = { prelude: string; ancestors: string[] };

/** Brace-depth parse: returns every block with the preludes of its enclosing blocks. */
function parseBlocks(css: string): Block[] {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const out: Block[] = [];
  const stack: string[] = [];
  let buf = "";
  for (const ch of src) {
    if (ch === "{") {
      const prelude = buf.trim();
      out.push({ prelude, ancestors: [...stack] });
      stack.push(prelude);
      buf = "";
    } else if (ch === "}") {
      stack.pop();
      buf = "";
    } else if (ch === ";") {
      buf = "";
    } else {
      buf += ch;
    }
  }
  return out;
}

/** Declarations (property names) with the chain of enclosing preludes. */
function parseDeclarations(css: string): { prop: string; chain: string[] }[] {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const out: { prop: string; chain: string[] }[] = [];
  const stack: string[] = [];
  let buf = "";
  for (const ch of src) {
    if (ch === "{") {
      stack.push(buf.trim());
      buf = "";
    } else if (ch === "}") {
      if (buf.trim().includes(":")) out.push({ prop: buf.trim().split(":")[0].trim(), chain: [...stack] });
      stack.pop();
      buf = "";
    } else if (ch === ";") {
      if (buf.trim().includes(":")) out.push({ prop: buf.trim().split(":")[0].trim(), chain: [...stack] });
      buf = "";
    } else buf += ch;
  }
  return out;
}

const MOTION = "@media (prefers-reduced-motion: no-preference)";
const SUPPORTS = "@supports (animation-timeline: view())";

describe("Reveal", () => {
  it("renders children visibly with no inline opacity or transform", () => {
    render(
      <Reveal>
        <p>hello reveal</p>
      </Reveal>,
    );
    const el = screen.getByText("hello reveal").parentElement as HTMLElement;
    const style = el.getAttribute("style") ?? "";
    expect(screen.getByText("hello reveal")).toBeTruthy();
    expect(style).not.toMatch(/opacity|transform/);
  });

  it("server-renders children into the HTML", () => {
    const html = renderToString(
      <Reveal>
        <p>ssr child</p>
      </Reveal>,
    );
    expect(html).toContain("ssr child");
    expect(html).not.toMatch(/opacity|transform/);
  });

  it("keeps every animation rule inside both the motion media query and the supports query", () => {
    const css = readFileSync(cssPath, "utf8");
    const PRINT = "@media print";
    const all = parseDeclarations(css).filter((d) => /^animation/.test(d.prop));
    // The print override (animation: none) is deliberately outside the guard blocks.
    const decls = all.filter((d) => !d.chain.includes(PRINT));
    expect(decls.length).toBeGreaterThan(0);
    expect(decls.some((d) => d.prop === "animation-timeline")).toBe(true);
    for (const d of decls) {
      expect(d.chain).toContain(MOTION);
      expect(d.chain).toContain(SUPPORTS);
    }
    const keyframes = parseBlocks(css).filter((b) => b.prelude.startsWith("@keyframes"));
    expect(keyframes.length).toBeGreaterThan(0);
    for (const k of keyframes) {
      expect(k.ancestors).toContain(MOTION);
      expect(k.ancestors).toContain(SUPPORTS);
    }
  });
});

describe("Reveal fill and print", () => {
  const css = readFileSync(cssPath, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

  it("has no backwards fill, so pre-entry content is fully visible", () => {
    const m = css.match(/animation\s*:\s*([^;}]+)/g) ?? [];
    expect(m.length).toBeGreaterThan(0);
    for (const decl of m) {
      if (decl.includes("none")) continue;
      expect(decl).not.toMatch(/\bboth\b|\bbackwards\b/);
    }
    expect(css).not.toMatch(/animation-fill-mode\s*:\s*(both|backwards)/);
  });

  it("disables the animation in print", () => {
    const blocks = parseDeclarations(css).filter(
      (d) => d.prop === "animation" && d.chain.includes("@media print"),
    );
    expect(blocks.length).toBe(1);
    expect(css).toMatch(/@media print\s*\{\s*\.reveal\s*\{\s*animation:\s*none/);
  });
});

describe("Reveal range", () => {
  it("uses fixed pixel lengths in animation-range and no percentages", () => {
    const css = readFileSync(cssPath, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const m = css.match(/animation-range\s*:\s*([^;}]+)/);
    expect(m).not.toBeNull();
    const value = m![1];
    expect(value).not.toContain("%");
    expect(value).toMatch(/\d+px/);
    expect(css).toMatch(/to\s*\{[^}]*transform:\s*none/);
  });
});
