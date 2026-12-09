import { site } from "@/content/site";
import { siteUrl } from "./siteUrl";

/** schema.org Person. Deliberately has no email and no phone. */
export function personJsonLd() {
  const sameAs = [site.links.linkedin, site.links.github].filter(
    (u): u is string => Boolean(u),
  );
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kennu Ursabia",
    url: siteUrl(),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Davao City",
      addressCountry: "PH",
    },
    sameAs,
  };
}

/** JSON for the ld+json script body; every "<" is written as the six characters <. */
export function personJsonLdScript(): string {
  return JSON.stringify(personJsonLd()).replace(/</g, "\\u003c");
}
