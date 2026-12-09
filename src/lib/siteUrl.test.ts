import { afterEach, describe, expect, it } from "vitest";
import { siteUrl } from "./siteUrl";

const original = process.env.NEXT_PUBLIC_SITE_URL;
const originalCf = process.env.CF_PAGES;
afterEach(() => {
  if (original === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
  else process.env.NEXT_PUBLIC_SITE_URL = original;
  if (originalCf === undefined) delete process.env.CF_PAGES;
  else process.env.CF_PAGES = originalCf;
});

describe("siteUrl", () => {
  it("returns the env value without a trailing slash", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://example.com/";
    expect(siteUrl()).toBe("https://example.com");
  });
  it("falls back to localhost", () => {
    delete process.env.CF_PAGES;
    delete process.env.NEXT_PUBLIC_SITE_URL;
    expect(siteUrl()).toBe("http://localhost:3000");
  });
  it("falls back for an empty string", () => {
    delete process.env.CF_PAGES;
    process.env.NEXT_PUBLIC_SITE_URL = "";
    expect(siteUrl()).toBe("http://localhost:3000");
  });
  it("falls back for whitespace only", () => {
    delete process.env.CF_PAGES;
    process.env.NEXT_PUBLIC_SITE_URL = "   ";
    expect(siteUrl()).toBe("http://localhost:3000");
  });
  it("strips multiple trailing slashes", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://example.com///";
    expect(siteUrl()).toBe("https://example.com");
  });
  it("returns a scheme-less value as-is (layout's new URL() then fails the build loudly)", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "example.com";
    expect(siteUrl()).toBe("example.com");
    expect(() => new URL(siteUrl())).toThrow();
  });
  describe("on Cloudflare Pages (CF_PAGES=1)", () => {
    it("throws when NEXT_PUBLIC_SITE_URL is unset", () => {
      process.env.CF_PAGES = "1";
      delete process.env.NEXT_PUBLIC_SITE_URL;
      expect(() => siteUrl()).toThrow(/NEXT_PUBLIC_SITE_URL/);
    });
    it("throws for empty and whitespace-only values", () => {
      process.env.CF_PAGES = "1";
      process.env.NEXT_PUBLIC_SITE_URL = "";
      expect(() => siteUrl()).toThrow(/NEXT_PUBLIC_SITE_URL/);
      process.env.NEXT_PUBLIC_SITE_URL = "   ";
      expect(() => siteUrl()).toThrow(/NEXT_PUBLIC_SITE_URL/);
    });
    it("returns the value when it is set", () => {
      process.env.CF_PAGES = "1";
      process.env.NEXT_PUBLIC_SITE_URL = "https://example.pages.dev/";
      expect(siteUrl()).toBe("https://example.pages.dev");
    });
  });
});
