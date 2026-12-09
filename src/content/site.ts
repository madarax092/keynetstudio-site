export type Project = {
  slug: string;
  name: string;
  status: "in-progress" | "shipped";
  summary: string;
  facts: string[];
  stack: string[];
  repoUrl?: string;
  /** Visual used when there are no screenshots. Defaults to "badge". */
  visual?: "diagram" | "badge";
  screenshots: { src: string; alt: string }[];
};

export type Certification = {
  name: string;
  issuer: "Certiport";
  date: string;
  /** Optional https credential-verification link. Renders a "Verify" link only when set. */
  verifyUrl?: string;
};

export type About = {
  heading: string;
  paragraphs: string[];
  education: string;
  role: string;
};

export type Site = {
  tagline: string;
  subline: string;
  about: About;
  /** Optional CV. Renders a "Download CV" link in Contact only when set. */
  resume?: { href: string; label?: string };
  /** Optional one-line availability note, shown in Contact only when set. */
  availability?: string;
  projects: Project[];
  certifications: Certification[];
  skills: Record<string, string[]>;
  links: {
    github: string;
    linkedin?: string;
    emailParts: [string, string];
  };
};

export const site: Site = {
  // Hero copy approved by the owner on 10 December 2026.
  tagline: "I build web and mobile products that solve real problems.",
  subline: "Kennu Ursabia · Web & full-stack developer · Davao City",
  // Bio wording approved by the owner on 10 December 2026.
  about: {
    heading: "About",
    paragraphs: [
      "I'm an Information Technology student based in Davao City, Philippines.",
      "Alongside my studies I work part-time in IT support.",
      "My capstone project is KiloTap, a mobile app I'm building with Flutter. I also hold Certiport IT Specialist certifications.",
    ],
    education:
      "BS Information Technology, University of Mindanao (Matina Campus), expected 2027",
    role: "Part-time IT support",
  },
  // Availability line approved by the owner on 10 December 2026.
  availability: "Open to remote work, and to on-site roles around Davao City.",
  // Resume approved by the owner on 10 December 2026. Source: resume/resume.html (no phone, no email).
  resume: { href: "/resume.pdf" },
  projects: [
    {
      slug: "kilotap",
      name: "KiloTap",
      status: "in-progress",
      summary:
        "A Flutter mobile app that connects people selling scrap with buyers who collect it.",
      facts: [
        "Two-sided scrap marketplace",
        "Sellers book scrap pickups",
        "Buyers and collectors accept them",
        "Firebase backend",
        "Public GitHub repository",
      ],
      stack: ["Flutter", "Dart", "Firebase"],
      repoUrl: "https://github.com/madarax092/kilotap",
      visual: "diagram",
      screenshots: [],
    },
    {
      slug: "keynetstudio-portfolio",
      name: "KeyNetStudio portfolio",
      status: "shipped",
      summary: "This site: a fast one-page portfolio.",
      facts: [
        "Static export",
        "Runs on the Cloudflare Pages free plan",
        "Respects reduced motion",
        "No tracking or cookies",
      ],
      stack: ["Next.js", "React", "TypeScript"],
      repoUrl: "https://github.com/madarax092/keynetstudio-site",
      visual: "badge",
      screenshots: [],
    },
  ],
  certifications: [
    { name: "Cybersecurity", issuer: "Certiport", date: "Oct 2026" },
    { name: "Network Security", issuer: "Certiport", date: "Jul 2026" },
    { name: "Networking", issuer: "Certiport", date: "Dec 2025" },
    { name: "HTML and CSS", issuer: "Certiport", date: "May 2025" },
    { name: "Databases", issuer: "Certiport", date: "Mar 2025" },
  ],
  skills: {
    Languages: ["Java", "Python", "C++", "PHP"],
    Web: ["HTML and CSS", "React"],
    Mobile: ["Flutter"],
    Other: ["Networking", "Cybersecurity", "Databases", "Troubleshooting"],
  },
  links: {
    github: "https://github.com/madarax092",
    linkedin: "https://www.linkedin.com/in/kennu-justin-ursabia-b20a62325/",
    emailParts: ["kennuursabia123", "gmail.com"],
  },
};
