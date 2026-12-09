import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { site } from "./site";
import { contrastRatio } from "@/lib/contrast";

describe("site content", () => {
  it("has exactly the KiloTap project", () => {
    expect(site.projects).toHaveLength(1);
    const p = site.projects[0];
    expect(p.slug).toBe("kilotap");
    expect(p.status).toBe("in-progress");
    expect(p.repoUrl).toBe("https://github.com/madarax092/kilotap");
    expect(p.screenshots).toEqual([]);
  });

  it("lists the five certifications newest first", () => {
    expect(site.certifications).toEqual([
      { name: "Cybersecurity", issuer: "Certiport", date: "Oct 2026" },
      { name: "Network Security", issuer: "Certiport", date: "Jul 2026" },
      { name: "Networking", issuer: "Certiport", date: "Dec 2025" },
      { name: "HTML and CSS", issuer: "Certiport", date: "May 2025" },
      { name: "Databases", issuer: "Certiport", date: "Mar 2025" },
    ]);
  });

  it("has exactly the agreed skill groups", () => {
    expect(site.skills).toEqual({
      Languages: ["Java", "Python", "C++", "PHP"],
      Web: ["HTML and CSS", "React"],
      Mobile: ["Flutter"],
      Other: ["Networking", "Cybersecurity", "Databases", "Troubleshooting"],
    });
  });

  it("contains no forbidden words or phone-like numbers in projects/links", () => {
    const json = JSON.stringify({ p: site.projects, l: site.links });
    expect(json).not.toMatch(/dental|YOLO|MobileNet/i);
    expect(json).not.toMatch(/\+?\d[\d\s().-]{8,}\d/);
  });

  it("has the owner's links and keeps the email split", () => {
    expect(site.links.github).toBe("https://github.com/madarax092");
    expect(site.links.linkedin).toBe("https://www.linkedin.com/in/kennu-justin-ursabia-b20a62325/");
    expect(site.links.emailParts).toHaveLength(2);
    const [user, domain] = site.links.emailParts;
    expect(JSON.stringify(site)).not.toContain(`${user}@${domain}`);
  });
});

describe("hero copy", () => {
  it("names the owner in the subline", () => {
    expect(site.subline).toBe("Kennu Ursabia · Web & full-stack developer · Davao City");
  });
});

describe("surface token contrast", () => {
  const css = readFileSync("src/styles/tokens.css", "utf8");
  it("defines --surface as #17181b", () => {
    expect(css).toMatch(/--surface:\s*#17181b/i);
  });
  it.each(["#ece8e0", "#9a968d", "#c4a574"])("%s on surface >= 4.5", (fg) => {
    expect(contrastRatio(fg, "#17181b")).toBeGreaterThanOrEqual(4.5);
  });
});
