export interface TimelineItem {
  title: string;
  org: string;
  period?: string;
  points?: string[];
  /** Education only: the headline number shown on its card. */
  score?: { value: string; outOf: string };
}

export const experience: TimelineItem[] = [
  {
    title: "E-commerce Sales & Customer Support Executive",
    org: "Elorva Perfume",
    period: "Present",
    points: [
      "Manage online perfume sales and customer inquiries.",
      "Give customers product information and help them through the purchase.",
      "Process and enter customer orders, and keep order records up to date.",
    ],
  },
  {
    title: "In-Charge, Content & Development",
    org: "Sohopathi (platform)",
    period: "Previous",
    points: [
      "Led the platform's content and development side, including a team that organized and managed online events.",
    ],
  },
  {
    title: "Admin (Volunteer)",
    org: "College Admission Helpline",
    points: [
      "Guide students through finding colleges and completing applications on the helpline's online page.",
    ],
  },
  {
    title: "Section Representative",
    org: "BAFSK Photography Club",
    points: [
      "Represented my section and helped coordinate between members and organizers.",
    ],
  },
];
