import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { personJsonLd, personJsonLdScript } from "./jsonLd";
import { siteUrl } from "./siteUrl";

describe("personJsonLd", () => {
  const ld = personJsonLd();
  it("describes the owner", () => {
    expect(ld["@type"]).toBe("Person");
    expect(ld.name).toBe("Kennu Ursabia");
    expect(ld.url).toBe(siteUrl());
    expect(ld.address).toEqual({
      "@type": "PostalAddress",
      addressLocality: "Davao City",
      addressCountry: "PH",
    });
    expect(ld.sameAs).toEqual([site.links.linkedin, site.links.github]);
  });
  it("contains no email, phone or mailto", () => {
    const json = JSON.stringify(ld);
    const [user, domain] = site.links.emailParts;
    expect(json).not.toContain(user);
    expect(json).not.toContain(domain);
    expect(json).not.toMatch(/\w@\w|mailto|tel:|telephone|"email"/i);
  });

  it("script content has no '<' yet parses back to the same data", () => {
    const script = personJsonLdScript();
    expect(script).not.toContain("<");
    expect(JSON.parse(script)).toEqual(personJsonLd());
  });

  it("escapes '<' as the six characters \\u003c", () => {
    const orig = site.links.github;
    site.links.github = "https://x.test/</script>";
    try {
      const script = personJsonLdScript();
      expect(script).not.toContain("<");
      expect(script).toContain("\\u003c/script>");
      expect(JSON.parse(script).sameAs).toContain("https://x.test/</script>");
    } finally {
      site.links.github = orig;
    }
  });
});
