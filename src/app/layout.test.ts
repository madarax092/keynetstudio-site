import { describe, expect, it } from "vitest";
import { siteUrl } from "@/lib/siteUrl";
import { metadata, viewport } from "./layout";

const title = "KeyNetStudio | Kennu Ursabia, Web & Full-Stack Developer";
const description =
  "Portfolio of Kennu Ursabia (KeyNetStudio), a web and full-stack developer in Davao City, Philippines.";

describe("root metadata", () => {
  it("has the exact title, description and metadataBase", () => {
    expect(metadata.title).toBe(title);
    expect(metadata.description).toBe(description);
    expect(metadata.metadataBase).toEqual(new URL(siteUrl()));
  });

  it("has exact Open Graph and Twitter card metadata", () => {
    expect(metadata.openGraph).toEqual({
      type: "website",
      title,
      description,
      images: [
        { url: "/og-image.png", width: 1200, height: 630, alt: "KeyNetStudio — Kennu Ursabia, web and full-stack developer" },
      ],
    });
    expect(metadata.twitter).toEqual({ card: "summary_large_image" });
  });

  it("declares exactly the three icons", () => {
    expect(metadata.icons).toEqual({
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      ],
      apple: "/apple-touch-icon.png",
    });
  });

  it("sets themeColor in the viewport export", () => {
    expect(viewport.themeColor).toBe("#111214");
  });
});
