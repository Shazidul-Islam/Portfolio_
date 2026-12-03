export interface Skill {
  name: string;
  /** Still being learned, shown with a "learning" marker. */
  learning?: boolean;
}

export interface SkillGroup {
  title: string;
  items: Skill[];
}

// From the CV. Which projects use a skill is worked out automatically
// from each project's `tech` list in data/projects.ts.
export const skills: SkillGroup[] = [
  {
    title: "Languages",
    items: [
      { name: "Java" },
      { name: "C#" },
      { name: "C++" },
      { name: "Python" },
      { name: "JavaScript" },
      { name: "TypeScript", learning: true },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", learning: true },
      { name: "Express.js", learning: true },
      { name: "PostgreSQL", learning: true },
    ],
  },
  {
    title: "Frontend",
    items: [{ name: "React" }, { name: "Next.js" }, { name: "HTML" }, { name: "CSS" }],
  },
  {
    title: "Frameworks & platforms",
    items: [{ name: ".NET" }, { name: "Java Swing" }, { name: "discord.py" }],
  },
  {
    title: "Databases",
    items: [{ name: "PostgreSQL" }, { name: "MySQL" }, { name: "Oracle" }],
  },
  {
    title: "Tools",
    items: [{ name: "Git" }, { name: "GitHub" }, { name: "VS Code" }, { name: "Vercel" }],
  },
];

export const languages = ["Bengali", "English"];
