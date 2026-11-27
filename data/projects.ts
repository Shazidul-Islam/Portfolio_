/**
 * Add a project by copying one object in this array.
 * `slug` becomes the URL: /projects/<slug>
 */
export type ProjectStatus = "shipped" | "coming-soon";

export interface ProjectLinks {
  github?: string;
  /** Only rendered when a live demo actually exists. */
  demo?: string;
}

/** Config for the CSS-generated card artwork (no fake screenshots). */
export interface ProjectVisual {
  monogram: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Two-line description used on the project card. */
  summary: string;
  status: ProjectStatus;
  tech: string[];
  links: ProjectLinks;
  visual: ProjectVisual;
  /** Detail-page content. Leave empty for a "coming soon" entry. */
  problem?: string;
  built?: string;
  learnings?: string[];
}

export const projects: Project[] = [
  {
    slug: "discord-welcome-reminder-bot",
    title: "Discord Welcome & Reminder Bot",
    summary:
      "A Discord bot that welcomes new members and posts scheduled @everyone reminders, built in Python with AI-assisted coding.",
    status: "shipped",
    tech: ["Python", "discord.py"],
    links: {
      // TODO: replace with the exact repository URL once it is public.
      // Currently points to the GitHub profile as requested.
      github: "https://github.com/Shazidul-Islam",
    },
    visual: {
      monogram: ">_",
      caption: "discord-bot.py",
    },
    problem:
      "On a busy Discord server, new members can go unnoticed and recurring announcements are easy to forget. Welcoming people and posting reminders by hand depends on someone being online at the right moment.",
    built:
      "I built a bot in Python with discord.py that sends a welcome message when a member joins and posts scheduled @everyone reminders on the server. I wrote it with AI-assisted coding in OpenCode, working through the generated code and adjusting it until the behaviour matched what I wanted.",
    learnings: [
      "How a Discord bot receives events and responds to them",
      "Scheduling recurring messages and thinking about bot permissions",
      "Reading library documentation and checking AI-generated code before trusting it",
    ],
  },
  {
    slug: "pixelated-book",
    title: "Pixelated Book",
    summary:
      "An online book store where users can buy books and read them as PDFs inside the app, built with Java and Java Swing.",
    status: "shipped",
    tech: ["Java", "Java Swing"],
    links: {
      github: "https://github.com/Shazidul-Islam/Project_Book",
    },
    visual: {
      monogram: "PDF",
      caption: "pixelated-book.java",
    },
    problem:
      "Buying a book and then reading it usually means moving between a store, a downloads folder and a separate PDF viewer. The reading experience is disconnected from the purchase.",
    built:
      "I built a desktop book store with Java Swing where users can browse and buy books, then open and read them as PDFs without leaving the application. The store and the reader live in the same interface.",
    learnings: [
      "Structuring a desktop interface with Java Swing",
      "Opening and displaying PDF files from inside an application",
      "Breaking a small app into screens and reusable pieces",
    ],
  },
  {
    // TODO: replace this placeholder with your next real project.
    slug: "coming-soon",
    title: "Next project",
    summary:
      "Something new is in progress. This slot is ready for the next build — check back soon.",
    status: "coming-soon",
    tech: [],
    links: {},
    visual: {
      monogram: "…",
      caption: "work-in-progress",
    },
  },
];

/** Only real projects get a detail page and a clickable card. */
export const shippedProjects = projects.filter((project) => project.status === "shipped");

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
