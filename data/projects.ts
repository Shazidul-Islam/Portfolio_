export type DemoKey = "docker" | "discord" | "service" | "book" | "site";

export interface Project {
  slug: string;
  title: string;
  /** HTTP-style verb shown on the endpoint list (just a label). */
  method: string;
  /** What kind of work it was, e.g. "research" or "course project". */
  kind: string;
  /** 1-2 lines for the card. */
  summary: string;
  tech: string[];
  github?: string;
  demo?: string;
  /** Which interactive mini-demo this project shows. */
  demoKey: DemoKey;
  /** Detail page sections. Each one is shown only if it is filled in. */
  problem?: string;
  built?: string;
  learnings?: string;
}

export const projects: Project[] = [
  {
    slug: "llm-docker-supply-chain",
    title: "LLM-Hallucinated Docker Images",
    method: "STUDY",
    kind: "research",
    summary:
      "Research on how large language models recommend Docker images that do not exist, and why that creates a container supply-chain security risk.",
    tech: ["Python", "Jupyter", "Docker", "LLM APIs", "Security"],
    github: "https://github.com/Shazidul-Islam/docker-hallucination-study",
    demoKey: "docker",
    problem:
      "Developers increasingly ask LLMs which Docker image to use. If a model names an image that does not exist, an attacker can register that name and ship malicious software to everyone who trusts the suggestion.",
    built:
      "A research project (Research Methodology course) with a public replication package: notebooks that collect LLM answers, validate each image against registries, and analysis scripts that reproduce every number from the saved data.",
    // TODO: add the paper link or key findings once they are public.
  },
  {
    slug: "discord-welcome-reminder-bot",
    title: "Discord Welcome & Reminder Bot",
    method: "BOT",
    kind: "side project",
    summary:
      "A Discord bot that automatically welcomes new members and posts scheduled @everyone reminders to the server.",
    tech: ["Python", "discord.py", "OpenCode"],
    // TODO: add the exact repository URL (it is not on the public GitHub list yet).
    demoKey: "discord",
    problem:
      "Community servers need a friendly first message for new members and reminders that go out on time without anyone having to remember them.",
    built:
      "A bot written in Python with discord.py that greets each new member and posts scheduled @everyone reminders. I built it with AI-assisted coding using OpenCode.",
    // TODO: add what you learned (hosting, scheduling, permissions...).
  },
  {
    slug: "local-service-platform",
    title: "Local Service Platform",
    method: "GET",
    kind: "course project",
    summary:
      "A group project in C# that connects local-area residents with service providers such as plumbers and gardeners.",
    tech: ["C#", ".NET"],
    github: "https://github.com/Shazidul-Islam/LSM_C-_Project-",
    demoKey: "service",
    problem:
      "Finding a trusted plumber or gardener nearby is hard. This platform connects people in the same area with local service providers.",
    built: "A university group project built in C# on .NET.",
  },
  {
    slug: "pixelated-book",
    title: "Pixelated Book",
    method: "READ",
    kind: "course project",
    summary:
      "An online library where users browse books and read them as PDFs inside the app, built with Java and Swing.",
    tech: ["Java", "Java Swing"],
    github: "https://github.com/Shazidul-Islam/Project_Book",
    demoKey: "book",
    problem:
      "Reading a book usually means leaving the store to open a separate PDF reader. This app keeps browsing and reading in one place.",
    built:
      "A university group project in Java with a Swing desktop interface. Users browse books and read them as PDFs inside the app.",
  },
  {
    slug: "this-portfolio",
    title: "This Portfolio",
    method: "SITE",
    kind: "personal site",
    summary:
      "The site you are on: a Next.js portfolio with a page / source flip, deployed on Vercel.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    github: "https://github.com/Shazidul-Islam/Portfolio_",
    demo: "https://shazidul.vercel.app/",
    demoKey: "site",
    problem:
      "A portfolio should show how I think, not just list what I know, so every project here has something you can click.",
    built:
      "Designed and deployed with Next.js (static export), TypeScript and Tailwind CSS. The same content renders as a cream editorial page or a dark source view.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
