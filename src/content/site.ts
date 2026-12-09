export type Project = {
  slug: string;
  name: string;
  status: "in-progress" | "shipped";
  summary: string;
  facts: string[];
  stack: string[];
  repoUrl?: string;
  screenshots: { src: string; alt: string }[];
};

export type Certification = {
  name: string;
  issuer: "Certiport";
  date: string;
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
      "Alongside my studies I work part-time in IT at a dental clinic, supporting the clinic's IT.",
      "My capstone project is KiloTap, a mobile app I'm building with Flutter. I also hold Certiport IT Specialist certifications.",
    ],
    education:
      "BS Information Technology, University of Mindanao (Matina Campus), expected 2027",
    role: "IT staff (part-time) at a dental clinic",
  },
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
