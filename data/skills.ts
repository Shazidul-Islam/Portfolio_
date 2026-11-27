/**
 * Skills are plain strings, grouped by category.
 * `learning: true` gives a group the distinct "currently learning" styling.
 */
export interface SkillGroup {
  title: string;
  /** Small monospace note shown next to the group title. */
  note?: string;
  learning?: boolean;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["C++", "Java", "Python"],
  },
  {
    title: "Web",
    skills: ["HTML", "CSS"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "OpenCode"],
  },
  {
    title: "Currently learning",
    note: "in progress",
    learning: true,
    skills: ["JavaScript", "TypeScript", "Next.js", "Tailwind CSS"],
  },
];
