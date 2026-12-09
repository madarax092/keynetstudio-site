import type { Metadata, Viewport } from "next";
import { personJsonLd } from "@/lib/jsonLd";
import { siteUrl } from "@/lib/siteUrl";
import "../styles/tokens.css";

const title = "KeyNetStudio | Kennu Ursabia, Web & Full-Stack Developer";
const description =
  "Portfolio of Kennu Ursabia (KeyNetStudio), a web and full-stack developer in Davao City, Philippines.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title,
  description,
  openGraph: {
    type: "website",
    title,
    description,
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: "KeyNetStudio — Kennu Ursabia, web and full-stack developer" },
    ],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#111214",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          // Static, owner-authored data; String.raw`<` is escaped so it cannot close the tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd()).replace(/</g, "\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
