import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import path from "node:path";
import { Nav } from "./Nav";

describe("Nav", () => {
  it("renders the four tab links with anchor hrefs", () => {
    render(<Nav />);
    const nav = screen.getByRole("navigation", { name: "Primary" });
    for (const [label, href] of [
      ["Projects", "#projects"],
      ["About", "#about"],
      ["Skills", "#skills"],
      ["Contact", "#contact"],
    ]) {
      expect(screen.getByRole("link", { name: label })).toHaveAttribute("href", href);
    }
    expect(nav).toBeInTheDocument();
  });

  it("renders the wordmark linking to #top", () => {
    render(<Nav />);
    expect(screen.getByText("KeyNet", { exact: false })).toBeInTheDocument();
    expect(screen.getByText("STUDIO")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /KeyNet\s*STUDIO/ })).toHaveAttribute("href", "#top");
  });

  it("keeps the accessible name \"KeyNet STUDIO\" with a space between the parts", () => {
    render(<Nav />);
    const link = screen.getByRole("link", { name: "KeyNet STUDIO" });
    expect(link.textContent).toBe("KeyNet STUDIO");
  });

  describe("narrow-phone layout (CSS structure)", () => {
    const css = readFileSync(path.join(__dirname, "Nav.module.css"), "utf8");
    const media = css.slice(css.indexOf("@media (max-width: 479px)"));

    it("hides STUDIO visually (not display:none) below 480px so the accessible name survives", () => {
      expect(media).toMatch(/\.studio\s*\{[^}]*clip:\s*rect\(0,\s*0,\s*0,\s*0\)/);
      expect(media).toMatch(/\.studio\s*\{[^}]*position:\s*absolute/);
      expect(media).not.toMatch(/\.studio\s*\{[^}]*display:\s*none/);
    });

    it("tightens gaps and tab font size below 480px", () => {
      expect(media).toMatch(/\.tabs\s*\{[^}]*gap:\s*\d+px/);
      expect(media).toMatch(/\.tab\s*\{[^}]*font-size:/);
    });

    it("keeps tap targets at least 44px tall", () => {
      expect(css).toMatch(/\.tab\s*\{[^}]*min-height:\s*44px/);
    });

    it("sizes the bar from the --nav-h token", () => {
      expect(css).toMatch(/\.bar\s*\{[^}]*height:\s*var\(--nav-h\)/);
    });
  });

  it("is sticky via its stylesheet class", () => {
    const { container } = render(<Nav />);
    const header = container.firstElementChild as HTMLElement;
    expect(header.className).not.toBe("");
    const css = readFileSync(path.join(__dirname, "Nav.module.css"), "utf8");
    expect(css).toMatch(/position:\s*sticky/);
  });

  it("defines inset gold-light focus-visible styles for tabs and wordmark", () => {
    const css = readFileSync(path.join(__dirname, "Nav.module.css"), "utf8");
    const rule = css.match(/\.wordmark:focus-visible,\s*\.tab:focus-visible\s*\{([^}]*)\}/);
    expect(rule).not.toBeNull();
    expect(rule![1]).toMatch(/outline:[^;]*var\(--gold-light\)/);
    expect(rule![1]).toMatch(/outline-offset:\s*-2px/);
  });
});
