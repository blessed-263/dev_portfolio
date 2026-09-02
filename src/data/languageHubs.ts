import { ASP_NET_COURSE, DOMETRAIN_CSHARP_CERT, PROFILE } from "./devResume";
import { PROJECTS } from "./projects";

export type LanguageLink = {
  name: string;
  url?: string;
  note?: string;
};

export type LanguageAssignment = {
  title: string;
  status: "Complete" | "In Progress" | "Not started";
  grade?: string;
  summary: string;
  topics: string[];
  url: string;
};

export type LanguageHub = {
  id: string;
  name: string;
  accent: string;
  summary: string;
  github: LanguageLink[];
  reposProfileUrl?: string;
  reposSectionLabel?: string;
  live?: LanguageLink[];
  credentials?: LanguageLink[];
  courses?: LanguageLink[];
  assignments?: LanguageAssignment[];
};

const ML_REPO = "https://github.com/BlessedOfficial/machine-learning-assignments";

export const LANGUAGE_HUB_IDS = ["csharp", "cpp", "python", "frontend"] as const;
export type LanguageHubId = (typeof LANGUAGE_HUB_IDS)[number];

export const LANGUAGE_HUBS: LanguageHub[] = [
  {
    id: "csharp",
    name: "C#",
    accent: "#68217A",
    summary: "University OOP & WinForms coursework, plus my first ASP.NET Core API.",
    github: [
      { name: "GameStore.API", url: ASP_NET_COURSE.projectUrl, note: "ASP.NET Core REST API" },
      { name: "Assign12", url: "https://github.com/BlessedOfficial/Assign12", note: "OOP coursework" },
      { name: "Assign13", url: "https://github.com/BlessedOfficial/Assign13", note: "Extended OOP" },
      { name: "Simulations", url: "https://github.com/BlessedOfficial/Simulations", note: "WinForms · simulation" },
    ],
    credentials: [
      { name: DOMETRAIN_CSHARP_CERT.title, url: DOMETRAIN_CSHARP_CERT.imageUrl },
      { name: ASP_NET_COURSE.title, url: ASP_NET_COURSE.playlistUrl, note: ASP_NET_COURSE.projectName },
    ],
  },
  {
    id: "cpp",
    name: "C++",
    accent: "#00599C",
    summary: "Systems practice — shell, games, simulation engines, and structured study repos.",
    github: [
      { name: "shell-cpp", url: "https://github.com/BlessedOfficial/shell-cpp", note: "Unix shell · CodeCrafters" },
      { name: "cpp-tic-tac-toe", url: "https://github.com/BlessedOfficial/cpp-tic-tac-toe", note: "OOP refactoring showcase" },
      { name: "LithiSim-Alpha", url: "https://github.com/BlessedOfficial/LithiSim-Alpha", note: "Simulation engine" },
      { name: "cpp-projects", url: "https://github.com/BlessedOfficial/cpp-projects", note: "Study track" },
    ],
  },
  {
    id: "python",
    name: "Python",
    accent: "#3572A5",
    summary:
      "TSU Machine Learning coursework — four completed agentic LLM tasks covering routing, RAG, guardrails, and GSM8K evaluation.",
    courses: [{ name: "Machine Learning", note: "TSU · Semester 4 · Excellent" }],
    github: [
      {
        name: "machine-learning-assignments",
        url: ML_REPO,
        note: "4 tasks · complete & marked",
      },
    ],
    assignments: [
      {
        title: "Task 1 — Foundation Patterns",
        status: "Complete",
        grade: "Marked",
        summary:
          "Automated customer support processor — prompt chaining, routing, parallelization, and reflection over 10+ sample tickets.",
        topics: ["Prompt chaining", "Routing", "Parallelization", "Reflection", "OpenRouter"],
        url: `${ML_REPO}/tree/main/task%201`,
      },
      {
        title: "Task 2 — Routed Research + Reflexion",
        status: "Complete",
        grade: "Marked",
        summary:
          "Domain-routed research assistant with query decomposition, Best-of-N, fan-in synthesis, and a Producer–Critic reflexion loop.",
        topics: ["Best-of-N", "Fan-in", "Reflexion", "Financial · Scientific · Historical routes"],
        url: `${ML_REPO}/tree/main/task%202`,
      },
      {
        title: "Task 3 — AI.Inc Knowledge Assistant",
        status: "Complete",
        grade: "Marked",
        summary:
          "Enterprise RAG Q&A — hybrid Chroma + BM25 retrieval, multi-agent orchestration, dual-LLM guardrails, RBAC. Red-team 9/9 pass.",
        topics: ["RAG", "Multi-agent", "Guardrails", "PII redaction", "Citation grounding"],
        url: `${ML_REPO}/tree/main/task%203`,
      },
      {
        title: "Task 4 — GSM8K Strategy Evaluation",
        status: "Complete",
        grade: "Marked",
        summary:
          "Compares ReAct, plan-and-execute, and program-of-thought on 50 golden math problems with Wilson CI scoring and observability traces.",
        topics: ["ReAct", "Plan-and-execute", "PoT", "Pairwise eval", "Failure taxonomy"],
        url: `${ML_REPO}/tree/main/task%204`,
      },
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    accent: "#1a1c1e",
    summary: "React, TypeScript, and Tailwind — nine shipped or proposed client platforms.",
    github: [
      {
        name: "PanasheBlessed-Projects",
        url: "https://git.hits.tsu.ru/PanasheBlessed-Projects",
        note: "TSU Git · coursework & frontend projects",
      },
      { name: "dev_portfolio", url: "https://github.com/BlessedOfficial/dev_portfolio", note: "This site · GitHub" },
    ],
    reposProfileUrl: "https://git.hits.tsu.ru/PanasheBlessed-Projects",
    reposSectionLabel: "Git",
    live: PROJECTS.map((p) => ({ name: p.title, url: p.link })),
  },
];

export const GITHUB_PROFILE_URL = PROFILE.github;

export function getLanguageHub(id: string): LanguageHub | undefined {
  return LANGUAGE_HUBS.find((hub) => hub.id === id);
}

export function languageHubPath(id: string): string {
  return `/languages/${id}`;
}
