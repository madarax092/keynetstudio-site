import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { site } from "./site";
import { contrastRatio } from "@/lib/contrast";

describe("site content", () => {
  it("has exactly the KiloTap and portfolio projects", () => {
    expect(site.projects).toHaveLength(2);
    const [k, p] = site.projects;
    expect(k.slug).toBe("kilotap");
    expect(k.status).toBe("in-progress");
    expect(k.repoUrl).toBe("https://github.com/madarax092/kilotap");
    expect(k.screenshots).toEqual([]);
    expect(k.visual).toBe("diagram");
    expect(p.slug).toBe("keynetstudio-portfolio");
    expect(p.status).toBe("shipped");
    expect(p.repoUrl).toBe("https://github.com/madarax092/keynetstudio-site");
    expect(p.stack).toEqual(["Next.js", "React", "TypeScript"]);
    expect(p.screenshots).toEqual([]);
    expect(p.visual).toBe("badge");
  });

  it("makes no Lighthouse score claims in projects", () => {
    expect(JSON.stringify(site.projects)).not.toMatch(/lighthouse/i);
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

describe("data-gated slots", () => {
  it("resume.href, if set, points to an existing file under public/ (or a valid https URL)", () => {
    if (!site.resume) return;
    const { href } = site.resume;
    if (href.startsWith("/")) {
      expect(existsSync(`public${href}`)).toBe(true);
    } else {
      expect(new URL(href).protocol).toBe("https:");
    }
  });

  it("every verifyUrl, if set, is a valid https URL", () => {
    for (const c of site.certifications) {
      if (c.verifyUrl === undefined) continue;
      expect(new URL(c.verifyUrl).protocol).toBe("https:");
    }
  });

});

describe("hero copy", () => {
  it("names the owner in the subline", () => {
    expect(site.subline).toBe("Kennu Ursabia · Web & full-stack developer · Davao City");
  });
});

describe("owner-approved copy", () => {
  it("describes the job as unnamed part-time IT support and never names the clinic", () => {
    expect(site.about.role).toBe("Part-time IT support");
    expect(JSON.stringify(site.about)).not.toMatch(/dental|clinic/i);
  });

  it("states remote preference and on-site around Davao City, without inventing roles or dates", () => {
    expect(site.availability).toBe("Open to remote work, and to on-site roles around Davao City.");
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
