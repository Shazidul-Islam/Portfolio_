// All personal info lives here (and in the other files in /data).
// Edit these values and the whole site updates.

export const site = {
  name: "Shazidul Islam Dipon",
  shortName: "Dipon",
  initials: "SD",

  // TODO: replace with your own tagline whenever you are ready.
  tagline: "Learning to build backends that don't break.",

  roleLine: "CSE undergraduate at AIUB, working toward backend and web development",

  // TODO: rewrite this bio in your own words.
  bio: [
    "I study Computer Science & Engineering at AIUB (CGPA 3.83, three-time Dean's List) and I'm building my backend skills with Node.js, Express.js and PostgreSQL, with React on the front.",
    "Alongside my studies I work at Elorva Perfume, in online sales and customer support, so I see how real people use an online store. I'm drawn to the parts of software that must not break: security, testing and quality.",
  ],

  // Shown as the open-to line in the hero and the contact section.
  seeking: "Software / backend development internship",
  status: "Open to internships",

  email: "shazidul.dipon24@gmail.com",
  location: "Dhaka, Bangladesh",
  university: "American International University-Bangladesh",

  // Put a photo at public/images/profile.jpg and set this to "/images/profile.jpg".
  // Leave empty to show the monogram card instead.
  photo: "/images/profile.jpg",

  resume: "/CV.pdf",

  links: {
    github: "https://github.com/Shazidul-Islam",
    linkedin: "https://www.linkedin.com/in/shazidul-islam-017118203/",
    facebook: "https://www.facebook.com/shazidulislam.dipon",
  },

  interests: ["Web Development", "Cyber Security", "Software Quality Assurance", "AI/ML"],
  learning: ["Node.js", "Express.js", "PostgreSQL", "React"],

  // Quick facts for the "press pass" card in the About section.
  facts: [
    { label: "Studying", value: "BSc CSE, AIUB (2023 - present)" },
    { label: "CGPA", value: "3.83 / 4.00" },
    { label: "Awards", value: "Dean's List, 3 times" },
    { label: "Based in", value: "Dhaka, Bangladesh" },
    { label: "Speaks", value: "Bengali, English" },
  ],

  // Production URL. Used for SEO tags, sitemap and JSON-LD.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://shazidul.vercel.app",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
} as const;

/** Prefix a path from /public with the base path (needed on GitHub Pages). */
export function withBase(path: string) {
  return `${site.basePath}${path}`;
}
