import { PROFILE } from "./devResume";

export type TopicLink = {
  name: string;
  url?: string;
  note?: string;
};

export type SkillTopic = {
  id: string;
  name: string;
  accent: string;
  summary: string;
  courses: TopicLink[];
  github?: TopicLink[];
  live?: TopicLink[];
};

export const SKILL_TOPICS: SkillTopic[] = [
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    accent: "#2d6a4f",
    summary: "Secure development and threat awareness from TSU coursework, applied on auth-heavy client platforms.",
    courses: [
      { name: "Cybersecurity Fundamentals", note: "TSU · Semester 4 · Excellent" },
      { name: "Software Testing", note: "TSU · Semester 4 · Excellent" },
    ],
    live: [
      { name: "ZISAR Elections", url: "https://www.zisar-elections.ru/", note: "Auth-backed voting portal" },
      { name: "Malachi", url: "https://malachi-iota.vercel.app/", note: "Privacy-first finance dashboard" },
    ],
  },
  {
    id: "simulation-modelling",
    name: "Simulation Modelling",
    accent: "#00599C",
    summary: "Simulation coursework at TSU — desktop models, engine practice, and assignment repos on GitHub.",
    courses: [
      { name: "Simulation Modelling", note: "TSU · Semester 4 · Excellent" },
      { name: "Programming Fundamentals I", note: "TSU · Semester 1 · Excellent" },
    ],
    github: [
      { name: "Simulations", url: "https://github.com/BlessedOfficial/Simulations", note: "WinForms coursework" },
      { name: "LithiSim-Alpha", url: "https://github.com/BlessedOfficial/LithiSim-Alpha", note: "Simulation engine" },
      { name: "Assign12", url: "https://github.com/BlessedOfficial/Assign12", note: "OOP · simulation module" },
    ],
  },
  {
    id: "github-workflow",
    name: "GitHub Workflow",
    accent: "#1a1c1e",
    summary: "Version control, iterative refactors, and public repos documenting how projects evolve over time.",
    courses: [{ name: "Introduction to Computer Science", note: "TSU · Semester 1 · Pass" }],
    github: [
      { name: "BlessedOfficial", url: PROFILE.github, note: "Profile · 9 repositories" },
      {
        name: "cpp-tic-tac-toe",
        url: "https://github.com/BlessedOfficial/cpp-tic-tac-toe",
        note: "Commit history as a refactor log",
      },
      { name: "dev_portfolio", url: "https://github.com/BlessedOfficial/dev_portfolio", note: "This site" },
    ],
  },
  {
    id: "system-architecture",
    name: "System Architecture",
    accent: "#68217A",
    summary: "System design from university modules through to production platforms with auth, APIs, and data layers.",
    courses: [
      { name: "System Analysis", note: "TSU · Semester 3 · Excellent" },
      { name: "Object-Oriented Programming", note: "TSU · Semester 3 · Excellent" },
      { name: "Web Application Development", note: "TSU · Semester 4 · Excellent" },
      { name: "Databases", note: "TSU · Semester 3 · Excellent" },
    ],
    github: [
      { name: "GameStore.API", url: "https://github.com/BlessedOfficial/GameStore.API", note: "REST API architecture" },
    ],
    live: [
      { name: "Accolink", url: "https://accolink.co.zw/", note: "Supabase · multi-role platform" },
      { name: "AmpEx", url: "https://www.ampex.store/", note: "Stripe · ticketing flows" },
      { name: "You & Me Gallery", url: "https://gallery.youandmeafrica.com/", note: "Railway API · R2 storage" },
    ],
  },
];

export function getSkillTopic(id: string): SkillTopic | undefined {
  return SKILL_TOPICS.find((topic) => topic.id === id);
}

export function skillTopicPath(id: string): string {
  return `/topics/${id}`;
}
