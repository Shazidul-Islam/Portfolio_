/**
 * Every piece of personal information lives here.
 * Edit this file to update the site — no component changes needed.
 */

export type SocialId = "github" | "linkedin" | "facebook";

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
}

export const site = {
  name: "Shazidul Islam Dipon",
  /** Used in the nav wordmark and footer. */
  shortName: "Shazidul",
  initials: "SD",

  /**
   * Canonical URL of the deployed site. Used by metadata, sitemap and robots.
   * TODO: change this if you deploy to Vercel or a custom domain.
   * For GitHub Pages keep the "/portfolio" suffix.
   */
  url: "https://shazidul-islam.github.io/portfolio",

  /** TODO: rewrite this tagline in your own words. */
  tagline: "I build clean, reliable web apps and care about how they are tested.",

  /**
   * The hero line types through these one at a time.
   * Keep each line short (roughly 55 characters or less).
   */
  roleLines: [
    "CSE student at AIUB, Dhaka",
    "learning web & software development",
    "interested in QA, security & AI/ML",
  ],

  /** Shows as a small status pill above the name. */
  status: "open to internships",

  location: "Dhaka, Bangladesh",
  university: "American International University-Bangladesh (AIUB)",
  universityShort: "AIUB",

  email: "shazidul.dipon24@gmail.com",

  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/Shazidul-Islam",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shazidul-islam-017118203/",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/shazidulislam.dipon",
    },
  ] satisfies SocialLink[],

  /**
   * TODO: add your CV at public/CV.pdf. The button already points here,
   * so the file is the only thing missing.
   */
  resumePath: "/CV.pdf",

  /**
   * TODO: add a professional photo at public/images/profile.jpg and set
   * profileImage: "/images/profile.jpg". While it is empty, the About
   * section renders an "SD" initials card instead.
   */
  profileImage: "",

  /**
   * TODO: rewrite this bio in your own voice (3–4 sentences).
   */
  bio: "I'm a Computer Science & Engineering student at AIUB, Dhaka, moving toward web and software development. I enjoy building practical tools, like a Discord bot I created with AI-assisted coding, and I'm interested in software quality, security and AI/ML. I'm currently looking for internship opportunities where I can learn, contribute and grow.",

  /** Short description used for SEO / social previews. */
  description:
    "Portfolio of Shazidul Islam Dipon, a Computer Science & Engineering student at AIUB in Dhaka, building web apps and learning software quality, security and AI/ML.",

  /**
   * TODO: rewrite this contact intro if you want a different tone.
   * Shown in the Contact section.
   */
  contactIntro:
    "I'm open to internship opportunities and happy to talk about web development, software quality or anything I'm learning. Send a message and I'll get back to you.",

  interests: ["Web Development", "Cyber Security", "Software Quality Assurance", "AI/ML"],

  learning: ["JavaScript", "TypeScript", "Next.js", "Tailwind CSS"],
};

export type Site = typeof site;

/** Section links used by the navbar and footer. */
export const navItems = [
  { id: "about", label: "about" },
  { id: "projects", label: "projects" },
  { id: "skills", label: "skills" },
  { id: "experience", label: "experience" },
  { id: "contact", label: "contact" },
] as const;

export type NavItem = (typeof navItems)[number];
