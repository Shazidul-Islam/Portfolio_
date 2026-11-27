/**
 * Experience and activities. `kind` is the small monospace tag shown in
 * the timeline (there are no dates for these roles, so keep it honest).
 */
export interface ExperienceItem {
  role: string;
  organization: string;
  kind: string;
  /** One or two impact-focused lines. No invented metrics. */
  description: string;
}

export const experience: ExperienceItem[] = [
  {
    role: "Admin",
    organization: "College Admission Helpline",
    kind: "volunteer",
    description:
      "Guide students through finding colleges and completing applications on the helpline's online page, keeping each step clear and easy to follow.",
  },
  {
    role: "Content Development In-charge",
    organization: "Online Sohopathi",
    kind: "leadership",
    description:
      "Led the content team for an online event, deciding what to publish and coordinating the team to deliver it.",
  },
  {
    role: "Section Representative",
    organization: "BAFSK Photography Club",
    kind: "representative",
    description:
      "Represented my section in the club and helped coordinate activities between members and organizers.",
  },
];
