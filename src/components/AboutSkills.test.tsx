import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { About } from "./About";
import { Skills } from "./Skills";

describe("About", () => {
  it("renders heading, education, role and section id", () => {
    const { container } = render(<About />);
    expect(screen.getByRole("heading", { level: 2, name: "About" })).toBeInTheDocument();
    expect(
      screen.getByText("BS Information Technology, University of Mindanao (Matina Campus), expected 2027"),
    ).toBeInTheDocument();
    expect(screen.getByText("IT staff (part-time) at a dental clinic")).toBeInTheDocument();
    const section = container.querySelector("section");
    expect(section).toHaveAttribute("id", "about");
    expect(section).toHaveAttribute("aria-labelledby");
  });

  it("lists all five certifications in data order with issuer and date", () => {
    render(<About />);
    expect(screen.getByRole("heading", { level: 3, name: "Certifications" })).toBeInTheDocument();
    const items = screen.getAllByRole("listitem");
    const certItems = items.filter((li) => li.textContent?.includes("Certiport IT Specialist"));
    expect(certItems).toHaveLength(5);
    certItems.forEach((li, i) => {
      const c = site.certifications[i];
      expect(li.textContent).toContain(c.name);
      expect(li.textContent).toContain(c.date);
      expect(li.textContent).toContain("Certiport IT Specialist");
    });
    expect(site.certifications.map((c) => c.date)).toEqual([
      "Oct 2026",
      "Jul 2026",
      "Dec 2025",
      "May 2025",
      "Mar 2025",
    ]);
  });

  it("renders no Verify links when verifyUrl is unset", () => {
    render(<About />);
    expect(screen.queryByRole("link", { name: /verify/i })).toBeNull();
  });

  it("renders a safe Verify link only for certifications with verifyUrl", () => {
    const certs = site.certifications.map((c, i) =>
      i === 0 ? { ...c, verifyUrl: "https://example.com/verify/1" } : c,
    );
    render(<About certifications={certs} />);
    const links = screen.getAllByRole("link", { name: /verify/i });
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "https://example.com/verify/1");
    expect(links[0]).toHaveAttribute("target", "_blank");
    expect(links[0]).toHaveAttribute("rel", "noopener noreferrer");
    expect(links[0]).toHaveAccessibleName(/Cybersecurity.*new tab/i);
  });

  it("renders no images", () => {
    const { container } = render(<About />);
    expect(container.querySelector("img")).toBeNull();
  });
});

describe("Skills", () => {
  it("renders the four groups in order with exact items", () => {
    const { container } = render(<Skills />);
    expect(container.querySelector("section")).toHaveAttribute("id", "skills");
    expect(screen.getByRole("heading", { level: 2, name: "Skills" })).toBeInTheDocument();
    const h3s = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(h3s).toEqual(["Languages", "Web", "Mobile", "Other"]);
    for (const [group, items] of Object.entries(site.skills)) {
      const h3 = screen.getByRole("heading", { level: 3, name: group });
      const list = within(h3.parentElement as HTMLElement).getByRole("list");
      expect(within(list).getAllByRole("listitem").map((li) => li.textContent)).toEqual(items);
    }
  });
});

describe("no proficiency indicators", () => {
  it("has no percent, stars or level wording", () => {
    const { container } = render(
      <>
        <About />
        <Skills />
      </>,
    );
    for (const el of Array.from(container.querySelectorAll("*"))) {
      expect(el.textContent ?? "").not.toMatch(/%|★|proficien|expert|beginner/i);
    }
  });
});

describe("site.about copy", () => {
  it("contains no forbidden content", () => {
    const text = JSON.stringify(site.about);
    expect(text).not.toMatch(/GPA|Honors|@/i);
    expect(text).not.toMatch(/\+?\d[\d\s().-]{8,}\d/);
    expect(text).not.toMatch(/dental clinic's name/i);
    expect(site.about.paragraphs.join(" ")).not.toMatch(
      /\b(I like|I love|I enjoy|passionate|enthusias)/i,
    );
    expect(site.about.paragraphs.join(" ")).not.toMatch(/troubleshoot|maintain/i);
    expect(site.about.heading).toBe("About");
    expect(site.about.paragraphs.length).toBeGreaterThanOrEqual(2);
    expect(site.about.paragraphs.length).toBeLessThanOrEqual(3);
  });
});

describe("shared section styles", () => {
  it("About, Skills and Projects use Section.module.css; Skills no longer borrows About's", () => {
    const read = (f: string) => readFileSync(`${import.meta.dirname}/${f}`, "utf8");
    expect(read("Skills.tsx")).toContain("./Section.module.css");
    expect(read("Skills.tsx")).not.toContain("About.module.css");
    expect(read("About.tsx")).toContain("./Section.module.css");
    expect(read("Projects.tsx")).toContain("./Section.module.css");
    const shared = read("Section.module.css");
    for (const cls of [".section", ".inner", ".heading", ".srOnly", ".groups", ".chips"]) {
      expect(shared).toContain(cls);
    }
  });
});
