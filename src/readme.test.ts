import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "@/content/site";

const readme = readFileSync(path.resolve(__dirname, "..", "README.md"), "utf8");
const address = `${site.links.emailParts[0]}@${site.links.emailParts[1]}`;

describe("README", () => {
  it("has the deploy, open items and hosting terms sections", () => {
    expect(readme).toContain("Deploy to Cloudflare Pages");
    expect(readme).toContain("Open items before launch");
    expect(readme).toContain("Hosting terms");
  });

  it("documents the build command and output directory", () => {
    expect(readme).toContain("npm run build");
    expect(readme).toContain("build output directory `out`");
  });

  it("warns about git history and public repositories before pushing, and about the CF build check", () => {
    expect(readme).toMatch(/git history/i);
    expect(readme).toMatch(/noreply/);
    expect(readme).toMatch(/fails on Cloudflare|build fails/i);
  });

  it("does not leak the public email address or a phone number", () => {
    expect(readme).not.toContain(address);
    expect(readme).not.toMatch(/\+?\d[\d\s().-]{8,}\d/);
  });
});
