import { readFileSync } from "node:fs";
import { renderToString } from "react-dom/server";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import Home from "./page";

const [user, domain] = site.links.emailParts;
const email = `${user}@${domain}`;

function renderHome() {
  return render(<Home />).container.ownerDocument;
}

describe("Home page", () => {
  it("has exactly one h1", () => {
    const doc = renderHome();
    expect(doc.querySelectorAll("h1")).toHaveLength(1);
  });

  it("has the five landmarks in DOM order", () => {
    const doc = renderHome();
    const ids = ["top", "projects", "about", "skills", "contact"];
    const els = ids.map((id) => doc.getElementById(id));
    els.forEach((el) => expect(el).not.toBeNull());
    for (let i = 1; i < els.length; i++) {
      const rel = els[i - 1]!.compareDocumentPosition(els[i]!);
      expect(rel & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
  });

  it("gives every img a non-empty alt and src", () => {
    const doc = renderHome();
    doc.querySelectorAll("img").forEach((img) => {
      expect((img.getAttribute("alt") ?? "").trim()).not.toBe("");
      expect((img.getAttribute("src") ?? "").trim()).not.toBe("");
    });
    expect(doc.querySelectorAll('img[src=""]')).toHaveLength(0);
  });

  it("uses no positive tabindex", () => {
    const doc = renderHome();
    doc.querySelectorAll("[tabindex]").forEach((el) => {
      expect(Number(el.getAttribute("tabindex"))).toBeLessThanOrEqual(0);
    });
  });

  it("has a skip link as the first link, targeting #main", () => {
    const doc = renderHome();
    const first = doc.querySelector("a");
    expect(first?.textContent).toBe("Skip to content");
    expect(first?.getAttribute("href")).toBe("#main");
    expect(doc.getElementById("main")).not.toBeNull();
  });

  it("does not expose the email in the static HTML or a tel: link", () => {
    // The email is revealed client-side after mount by design, so assert on the
    // server-rendered markup (what crawlers and no-JS visitors receive).
    const html = renderToString(<Home />);
    expect(html).not.toContain(email);
    expect(html).not.toContain("tel:");
    const doc = renderHome();
    expect(doc.querySelectorAll('a[href^="tel:"]')).toHaveLength(0);
  });

  it("removes the programmatic-focus outline on main but keeps the skip link visible", () => {
    const css = readFileSync(`${process.cwd()}/src/styles/tokens.css`, "utf8");
    expect(css).toMatch(/main:focus\s*\{[^}]*outline:\s*none/);
    expect(css).toMatch(/\.skip-link:focus-visible/);
  });

  it("defines --nav-h and uses it for scroll-margin; no body overflow-x hiding", () => {
    const css = readFileSync(`${process.cwd()}/src/styles/tokens.css`, "utf8");
    expect(css).toMatch(/--nav-h:\s*3\.5rem/);
    expect(css).toMatch(/section\[id\]\s*\{[^}]*scroll-margin-top:\s*calc\(var\(--nav-h\) \+ 8px\)/);
    expect(css).not.toMatch(/overflow-x/);
  });
});
