import { ASP_NET_COURSE, DOMETRAIN_CSHARP_CERT, PROFILE } from "./devResume";
import { PROJECTS } from "./projects";

export type LanguageCaseStudy = {
  summary: string;
  implemented: string[];
  learnt: string[];
  concepts: string[];
  tech?: string[];
};

export type LanguageLink = {
  name: string;
  url?: string;
  note?: string;
  /** When set, the row expands into a case study instead of only linking out */
  caseStudy?: LanguageCaseStudy;
};

export type LanguageAssignment = {
  title: string;
  status: "Complete" | "In Progress" | "Not started";
  grade?: string;
  summary: string;
  topics: string[];
  url: string;
  caseStudy?: LanguageCaseStudy;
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

function projectToLiveLink(project: (typeof PROJECTS)[number]): LanguageLink {
  return {
    name: project.title,
    url: project.link,
    note: `${project.category} · ${project.status === "CONCEPT" ? "concept" : project.status}`,
    caseStudy: {
      summary: project.description,
      implemented: project.implemented,
      learnt: project.learnt,
      concepts: project.concepts,
      tech: project.tech,
    },
  };
}

export const LANGUAGE_HUB_IDS = ["csharp", "cpp", "python", "frontend"] as const;
export type LanguageHubId = (typeof LANGUAGE_HUB_IDS)[number];

export const LANGUAGE_HUBS: LanguageHub[] = [
  {
    id: "csharp",
    name: "C#",
    accent: "#68217A",
    summary: "University OOP & WinForms coursework, plus my first ASP.NET Core API.",
    github: [
      {
        name: "GameStore.API",
        url: ASP_NET_COURSE.projectUrl,
        note: "ASP.NET Core REST API",
        caseStudy: {
          summary:
            "A Game Store catalog API — first end-to-end ASP.NET Core REST service, built as the capstone of Julio Casal's ASP.NET Core Full Course For Beginners.",
          implemented: [
            "CRUD REST endpoints for a game catalog resource",
            "Entity Framework Core data access against SQL Server",
            "DTOs and clean request/response shaping for API consumers",
            "Dependency injection wiring for services and DbContext",
            "User secrets and configuration for local development",
          ],
          learnt: [
            "How ASP.NET Core structures a real API from controllers through persistence",
            "EF Core migrations and entity modelling in a beginner-friendly catalog domain",
            "Why DTOs and DI matter once endpoints grow beyond hello-world",
            "Following a full YouTube course project through to a completed GitHub repo",
          ],
          concepts: [
            "REST API design",
            "ASP.NET Core middleware & routing",
            "Entity Framework Core",
            "Dependency injection",
            "DTOs",
            "Configuration & user secrets",
          ],
          tech: ["ASP.NET Core", "C#", "EF Core", "REST", "SQL Server"],
        },
      },
      {
        name: "Assign12",
        url: "https://github.com/BlessedOfficial/Assign12",
        note: "WinForms · simulation",
        caseStudy: {
          summary:
            "University simulation modelling assignment built with C# WinForms — desktop UI driving a simulation model.",
          implemented: [
            "WinForms interface for running and inspecting the simulation",
            "Event-driven controls wired to simulation model updates",
            "Desktop coursework deliverable for the simulation modelling brief",
          ],
          learnt: [
            "How WinForms events map onto interactive simulation demos",
            "Keeping simulation behaviour usable through a desktop UI under coursework constraints",
          ],
          concepts: ["WinForms", "Event-driven UI", "Simulation modelling", "Desktop coursework apps"],
          tech: ["C#", "WinForms", ".NET"],
        },
      },
      {
        name: "Assign13",
        url: "https://github.com/BlessedOfficial/Assign13",
        note: "WinForms · simulation",
        caseStudy: {
          summary:
            "Follow-up university simulation modelling assignment in C# WinForms — continuing the Assign12 desktop simulation track.",
          implemented: [
            "WinForms UI for the extended simulation coursework brief",
            "Event-driven controls wired to a more complete simulation model",
            "Desktop deliverable building on Assign12 WinForms patterns",
          ],
          learnt: [
            "How a second WinForms simulation assignment forces clearer structure once the domain is familiar",
            "Iterating a desktop simulation UI without rewriting everything from scratch",
          ],
          concepts: ["WinForms", "Event-driven UI", "Simulation modelling", "Iterative coursework"],
          tech: ["C#", "WinForms", ".NET"],
        },
      },
      {
        name: "Simulations",
        url: "https://github.com/BlessedOfficial/Simulations",
        note: "WinForms · simulation",
        caseStudy: {
          summary:
            "Event-driven WinForms desktop work tied to simulation modelling modules — forms, events, and UI vs logic separation.",
          implemented: [
            "WinForms UI surfaces for simulation coursework scenarios",
            "Event handlers connecting controls to model updates",
            "Separation between form code and core simulation logic",
          ],
          learnt: [
            "Desktop UI state is easy to tangle — keep logic out of the form where possible",
            "How WinForms events map onto interactive simulation demos",
          ],
          concepts: ["WinForms", "Event-driven UI", "UI state", "Simulation modelling"],
          tech: ["C#", "WinForms", ".NET"],
        },
      },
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
      {
        name: "shell-cpp",
        url: "https://github.com/BlessedOfficial/shell-cpp",
        note: "Unix shell · CodeCrafters",
        caseStudy: {
          summary:
            "A custom Unix shell built from scratch in C++ as part of the CodeCrafters Shell challenge — command parsing, builtins, PATH resolution, process execution, and I/O redirection.",
          implemented: [
            "Interactive REPL loop that reads a line, parses it, and executes a command",
            "Command tokenization and argument parsing for simple and quoted inputs",
            "Built-in commands (e.g. exit, echo, type, pwd, cd) handled inside the shell process",
            "PATH lookup to resolve external executables before spawning them",
            "Process creation and waiting with fork / exec-style execution of programs",
            "I/O redirection support for piping command output and input to files",
            "Error handling for unknown commands, missing binaries, and failed redirects",
          ],
          learnt: [
            "How a real shell sits between the user and the OS — not just printing text",
            "C++ systems programming against Linux process APIs and file descriptors",
            "Keeping parsing, builtins, and process execution in clear modules",
            "Debugging low-level failures (PATH misses, redirect errors, zombie/wait edge cases)",
            "Working through a staged challenge (CodeCrafters) with automated tests as the truth",
          ],
          concepts: [
            "Process model (fork / exec / wait)",
            "File descriptors & I/O redirection",
            "PATH resolution",
            "Command parsing / tokenization",
            "Builtins vs external commands",
            "Unix shell architecture",
            "Systems programming in C++",
          ],
          tech: ["C++", "Linux", "POSIX APIs", "CodeCrafters"],
        },
      },
      {
        name: "cpp-tic-tac-toe",
        url: "https://github.com/BlessedOfficial/cpp-tic-tac-toe",
        note: "OOP refactoring showcase",
        caseStudy: {
          summary:
            "A Tic-Tac-Toe game used as a skills showcase — starting simple, then refactoring toward OOP, clearer architecture, and a UI-facing direction, with Git history as the learning log.",
          implemented: [
            "Core game loop with board state, turns, and win / draw detection",
            "Progressive refactor from a flat implementation toward classes and modules",
            "Separation of game rules from presentation concerns",
            "Commit-by-commit evolution documented on GitHub",
          ],
          learnt: [
            "The simplest domains can still prove real engineering skill",
            "How to use Git history as a deliberate refactoring narrative",
            "Applying OOP and clean-code principles incrementally, not all at once",
          ],
          concepts: [
            "OOP refactoring",
            "Separation of concerns",
            "Game state machines",
            "Incremental design",
            "Git-driven iteration",
          ],
          tech: ["C++", "OOP", "Refactoring"],
        },
      },
      {
        name: "LithiSim-Alpha",
        url: "https://github.com/BlessedOfficial/LithiSim-Alpha",
        note: "Simulation engine",
        caseStudy: {
          summary:
            "Early simulation engine practice with CMake builds, terminal logging, and unit-test discipline.",
          implemented: [
            "CMake-based C++ project layout for a simulation engine prototype",
            "Terminal logging for engine events and diagnostics",
            "Unit test scaffolding around core engine behaviour",
          ],
          learnt: [
            "Structuring a C++ engine repo for reproducible builds",
            "Why logging and tests matter early in systems work",
          ],
          concepts: ["CMake", "Simulation engines", "Unit testing", "Logging"],
          tech: ["C++", "CMake", "Testing"],
        },
      },
      {
        name: "cpp-projects",
        url: "https://github.com/BlessedOfficial/cpp-projects",
        note: "Study track",
        caseStudy: {
          summary:
            "Folder-based C++ learning path — preprocessor basics and further modules as fundamentals level up.",
          implemented: [
            "Modular study folders for C++ language fundamentals",
            "Preprocessor and header organisation practice",
            "CMake wiring for small study targets",
          ],
          learnt: [
            "How to organise a long-running language study repo",
            "Building habits around headers, includes, and small compile units",
          ],
          concepts: ["Preprocessor", "Headers", "Study structure", "CMake"],
          tech: ["C++", "CMake"],
        },
      },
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
        caseStudy: {
          summary:
            "Four marked TSU Machine Learning assignments on agentic LLM systems — foundation patterns, routed research, enterprise RAG, and GSM8K strategy evaluation.",
          implemented: [
            "Task 1: customer-support processor with prompt chaining, routing, parallelization, and reflection",
            "Task 2: domain-routed research assistant with Best-of-N, fan-in synthesis, and reflexion",
            "Task 3: enterprise RAG knowledge assistant with hybrid retrieval, multi-agent orchestration, and guardrails",
            "Task 4: GSM8K evaluation comparing ReAct, plan-and-execute, and program-of-thought",
            "Shared Python notebooks / scripts organised per task in one GitHub repo",
          ],
          learnt: [
            "Agent patterns are engineering systems — routing, memory, and evaluation matter as much as prompts",
            "How to red-team and guardrail LLM apps (PII, citations, RBAC-style access ideas)",
            "Measuring strategy quality with held-out problems and statistical confidence intervals",
          ],
          concepts: [
            "Prompt chaining & routing",
            "RAG & hybrid retrieval",
            "Multi-agent orchestration",
            "Guardrails & evaluation",
            "ReAct / Plan-and-execute / PoT",
            "Reflexion loops",
          ],
          tech: ["Python", "OpenRouter", "Chroma", "BM25", "LangChain-style agents"],
        },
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
        caseStudy: {
          summary:
            "Foundation agent patterns applied to an automated customer-support ticket processor.",
          implemented: [
            "Prompt chaining pipeline over sample support tickets",
            "Intent / domain routing before specialised handling",
            "Parallelization across ticket batches",
            "Reflection step to critique and improve draft responses",
          ],
          learnt: [
            "Composing small LLM steps beats one giant prompt for support workflows",
            "Routing early keeps specialised prompts focused",
          ],
          concepts: ["Prompt chaining", "Routing", "Parallelization", "Reflection"],
          tech: ["Python", "OpenRouter"],
        },
      },
      {
        title: "Task 2 — Routed Research + Reflexion",
        status: "Complete",
        grade: "Marked",
        summary:
          "Domain-routed research assistant with query decomposition, Best-of-N, fan-in synthesis, and a Producer–Critic reflexion loop.",
        topics: ["Best-of-N", "Fan-in", "Reflexion", "Financial · Scientific · Historical routes"],
        url: `${ML_REPO}/tree/main/task%202`,
        caseStudy: {
          summary:
            "Research assistant that routes queries by domain, decomposes work, samples Best-of-N answers, then synthesises with a producer–critic loop.",
          implemented: [
            "Domain routes for financial, scientific, and historical research",
            "Query decomposition before specialised retrieval / generation",
            "Best-of-N sampling with fan-in synthesis",
            "Producer–Critic reflexion loop to refine drafts",
          ],
          learnt: [
            "Reflexion needs an explicit critic role — not just regenerating the same answer",
            "Fan-in synthesis is how multi-path research becomes one coherent brief",
          ],
          concepts: ["Best-of-N", "Fan-in", "Reflexion", "Query decomposition", "Domain routing"],
          tech: ["Python", "OpenRouter"],
        },
      },
      {
        title: "Task 3 — AI.Inc Knowledge Assistant",
        status: "Complete",
        grade: "Marked",
        summary:
          "Enterprise RAG Q&A — hybrid Chroma + BM25 retrieval, multi-agent orchestration, dual-LLM guardrails, RBAC. Red-team 9/9 pass.",
        topics: ["RAG", "Multi-agent", "Guardrails", "PII redaction", "Citation grounding"],
        url: `${ML_REPO}/tree/main/task%203`,
        caseStudy: {
          summary:
            "Enterprise knowledge assistant with hybrid retrieval, multi-agent orchestration, dual-LLM guardrails, and RBAC-aware answers — red-team 9/9.",
          implemented: [
            "Hybrid Chroma + BM25 retrieval for grounded answers",
            "Multi-agent orchestration around retrieve → answer → verify",
            "Dual-LLM guardrails including PII redaction",
            "Citation grounding and RBAC-style access constraints",
            "Red-team evaluation suite passing 9/9",
          ],
          learnt: [
            "RAG quality depends on retrieval hybridisation, not only embedding choice",
            "Guardrails and citations are product requirements for enterprise assistants",
          ],
          concepts: ["RAG", "Hybrid retrieval", "Multi-agent", "Guardrails", "Citation grounding", "RBAC"],
          tech: ["Python", "Chroma", "BM25"],
        },
      },
      {
        title: "Task 4 — GSM8K Strategy Evaluation",
        status: "Complete",
        grade: "Marked",
        summary:
          "Compares ReAct, plan-and-execute, and program-of-thought on 50 golden math problems with Wilson CI scoring and observability traces.",
        topics: ["ReAct", "Plan-and-execute", "PoT", "Pairwise eval", "Failure taxonomy"],
        url: `${ML_REPO}/tree/main/task%204`,
        caseStudy: {
          summary:
            "Head-to-head evaluation of ReAct, plan-and-execute, and program-of-thought on 50 GSM8K golden problems with Wilson CI scoring.",
          implemented: [
            "Comparable runners for ReAct, plan-and-execute, and PoT strategies",
            "50-problem golden GSM8K evaluation set",
            "Wilson confidence-interval scoring for strategy comparison",
            "Observability traces and a failure taxonomy for missed problems",
          ],
          learnt: [
            "Strategy choice is measurable — eval harnesses beat vibes",
            "Failure taxonomies explain *why* a strategy loses, not only that it lost",
          ],
          concepts: ["ReAct", "Plan-and-execute", "Program-of-thought", "Wilson CI", "Eval harnesses"],
          tech: ["Python", "GSM8K", "Observability"],
        },
      },
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    accent: "#1a1c1e",
    summary: "React, TypeScript, and Tailwind — shipped and proposed client platforms plus coursework.",
    github: [
      {
        name: "PanasheBlessed-Projects",
        url: "https://git.hits.tsu.ru/PanasheBlessed-Projects",
        note: "TSU Git · coursework & frontend projects",
        caseStudy: {
          summary:
            "TSU Higher IT School Git profile hosting coursework and frontend project work under PanasheBlessed-Projects.",
          implemented: [
            "Organised university frontend and web coursework on TSU Git",
            "Project repos (often private) used alongside live client sites on Vercel / custom domains",
          ],
          learnt: [
            "Keeping academic work on institutional Git while shipping client sites live",
            "Treating coursework repos as a practice record, not only submission folders",
          ],
          concepts: ["Version control", "Coursework portfolio", "Institutional Git (TSU Hits)"],
          tech: ["Git", "Frontend coursework"],
        },
      },
      {
        name: "dev_portfolio",
        url: "https://github.com/BlessedOfficial/dev_portfolio",
        note: "This site · GitHub",
        caseStudy: {
          summary:
            "Personal developer portfolio — editorial React site with collection filters, language hubs, education curriculum, and case-study project details.",
          implemented: [
            "React + Vite + Tailwind portfolio with Lenis smooth scroll and Motion transitions",
            "Filterable Collection with expandable Implemented / Learnt / Concepts case studies",
            "Language hubs for C#, C++, Python, and Frontend with expandable repo write-ups",
            "Education panel focused on curriculum summaries (not grades)",
            "Featured-work hero carousel and coloured skill / language badges",
          ],
          learnt: [
            "Portfolio UX works best when projects teach — not only link out",
            "Shared data models (projects, hubs) keep the site consistent as content grows",
            "Editorial layout + restrained motion reads more senior than dashboard clutter",
          ],
          concepts: [
            "Design systems in CSS variables",
            "Case-study information architecture",
            "Client-side routing",
            "Content-driven React apps",
            "Motion / interaction polish",
          ],
          tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion"],
        },
      },
    ],
    reposProfileUrl: "https://git.hits.tsu.ru/PanasheBlessed-Projects",
    reposSectionLabel: "Git",
    live: PROJECTS.map(projectToLiveLink),
  },
];

export const GITHUB_PROFILE_URL = PROFILE.github;

export function getLanguageHub(id: string): LanguageHub | undefined {
  return LANGUAGE_HUBS.find((hub) => hub.id === id);
}

export function languageHubPath(id: string): string {
  return `/languages/${id}`;
}
