import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Hero } from "./Hero";
import { site } from "@/content/site";

describe("Hero", () => {
  it("shows the tagline in the single h1 and the subline", () => {
    render(<Hero />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(site.tagline);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(site.subline)).toBeInTheDocument();
    expect(site.subline).toContain("Kennu Ursabia");
  });

  it("links the call-to-action buttons", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "View projects" })).toHaveAttribute("href", "#projects");
    expect(screen.getByRole("link", { name: "Message me" })).toHaveAttribute("href", "#contact");
  });

  it("is the #top anchor", () => {
    const { container } = render(<Hero />);
    expect(container.firstElementChild).toHaveAttribute("id", "top");
  });

  it("server HTML contains the full content with no opacity:0", () => {
    const html = renderToString(<Hero />);
    expect(html).toContain(site.tagline);
    expect(html).toContain("View projects");
    expect(html.replace(/\s/g, "")).not.toMatch(/opacity:0(?!\.)/);
  });

  it("keeps all CSS animation inside a prefers-reduced-motion: no-preference block", () => {
    // jsdom cannot prove real rendering; this checks the stylesheet structure only.
    const css = readFileSync(`${import.meta.dirname}/Hero.module.css`, "utf8");
    const open = css.indexOf("@media (prefers-reduced-motion: no-preference)");
    expect(open).toBeGreaterThan(-1);
    let depth = 0;
    let end = -1;
    for (let i = css.indexOf("{", open); i < css.length; i++) {
      if (css[i] === "{") depth++;
      if (css[i] === "}" && --depth === 0) {
        end = i;
        break;
      }
    }
    const outside = css.slice(0, open) + css.slice(end + 1);
    const inside = css.slice(open, end + 1);
    expect(inside).toMatch(/@keyframes/);
    expect(inside).toMatch(/animation:/);
    expect(outside).not.toMatch(/animation|@keyframes/);
  });

  it("is a server component with no data-animated hook", () => {
    const src = readFileSync(`${import.meta.dirname}/Hero.tsx`, "utf8");
    expect(src).not.toMatch(/use client/);
    expect(src).not.toMatch(/data-animated|useMotionOK/);
  });

  it("uses the --nav-h token for min-height and an on-palette outline button border", () => {
    const css = readFileSync(`${import.meta.dirname}/Hero.module.css`, "utf8");
    expect(css).toMatch(/min-height:\s*calc\(100svh - var\(--nav-h\)\)/);
    expect(css).toMatch(/\.secondary\s*\{[^}]*border:\s*1px solid var\(--muted\)/);
    expect(css).not.toMatch(/#4a4b50/);
  });
});
