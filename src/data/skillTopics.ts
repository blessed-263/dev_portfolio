import { PROFILE } from "./devResume";
import { PROJECTS } from "./projects";

export type TopicCaseStudy = {
  summary: string;
  implemented: string[];
  learnt: string[];
  concepts: string[];
  tech?: string[];
};

export type TopicLink = {
  name: string;
  url?: string;
  note?: string;
  caseStudy?: TopicCaseStudy;
};

export type SkillTopic = {
  id: string;
  name: string;
  accent: string;
  summary: string;
  /** Topic-level case study (Implemented / Learnt / Concepts) */
  caseStudy: TopicCaseStudy;
  courses: TopicLink[];
  github?: TopicLink[];
  live?: TopicLink[];
};

function fromProject(title: string, note?: string): TopicLink | undefined {
  const project = PROJECTS.find((p) => p.title === title);
  if (!project) return undefined;
  return {
    name: project.title,
    url: project.link,
    note: note ?? `${project.category} · ${project.status === "CONCEPT" ? "concept" : project.status}`,
    caseStudy: {
      summary: project.description,
      implemented: project.implemented,
      learnt: project.learnt,
      concepts: project.concepts,
      tech: project.tech,
    },
  };
}

export const SKILL_TOPICS: SkillTopic[] = [
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    accent: "#2d6a4f",
    summary: "Secure development and threat awareness from TSU coursework, applied on auth-heavy client platforms.",
    caseStudy: {
      summary:
        "Coursework in cybersecurity fundamentals and software testing, applied to production auth, privacy, and trust-sensitive products.",
      implemented: [
        "Auth-backed election access workflows on ZISAR Elections",
        "Privacy-first data posture on the Malachi wealth dashboard",
        "Secure coding and threat-awareness practices from TSU Cybersecurity Fundamentals",
        "Testing discipline from Software Testing applied to sensitive flows",
      ],
      learnt: [
        "Security UX is part of the product — login and vote flows must feel intentional",
        "Privacy requirements change what you store, where, and why",
        "Classroom threat models map directly onto client platforms with real users",
      ],
      concepts: [
        "Authentication & sessions",
        "Threat modelling",
        "Secure coding basics",
        "Privacy-first architecture",
        "Access control",
        "Trust-centred UI",
      ],
      tech: ["Supabase Auth", "React", "Secure session flows"],
    },
    courses: [
      { name: "Cybersecurity Fundamentals", note: "TSU · Semester 4" },
      { name: "Software Testing", note: "TSU · Semester 4" },
    ],
    live: [
      fromProject("ZISAR ELECTIONS", "Auth-backed voting portal"),
      fromProject("MALACHI", "Privacy-first finance dashboard"),
    ].filter(Boolean) as TopicLink[],
  },
  {
    id: "simulation-modelling",
    name: "Simulation Modelling",
    accent: "#00599C",
    summary: "Simulation coursework at TSU — desktop models, engine practice, and assignment repos on GitHub.",
    caseStudy: {
      summary:
        "Discrete-event and desktop simulation practice across TSU coursework and personal C# / C++ engine repos.",
      implemented: [
        "WinForms simulation coursework in the Simulations repo",
        "LithiSim-Alpha C++ engine prototype with CMake, logging, and tests",
        "Assign12 and Assign13 WinForms simulation assignments",
        "Semester 4 Simulation Modelling course applied to real code",
      ],
      learnt: [
        "Simulation code needs clear model vs UI boundaries",
        "Engine work rewards early logging and unit-test scaffolding",
        "University modelling theory becomes concrete in WinForms and C++ prototypes",
      ],
      concepts: [
        "Discrete-event simulation",
        "Model–view separation",
        "Event-driven desktop UI",
        "CMake engine layout",
        "Unit testing simulation logic",
      ],
      tech: ["C#", "WinForms", "C++", "CMake"],
    },
    courses: [
      { name: "Simulation Modelling", note: "TSU · Semester 4" },
      { name: "Programming Fundamentals I", note: "TSU · Semester 1" },
    ],
    github: [
      {
        name: "Simulations",
        url: "https://github.com/BlessedOfficial/Simulations",
        note: "WinForms coursework",
        caseStudy: {
          summary: "Event-driven WinForms desktop simulations tied to university modelling modules.",
          implemented: [
            "WinForms UI for coursework simulation scenarios",
            "Event handlers connecting controls to model updates",
            "Separation between form code and core simulation logic",
          ],
          learnt: [
            "Keep simulation logic out of the form where possible",
            "Desktop events map cleanly onto interactive demos",
          ],
          concepts: ["WinForms", "Event-driven UI", "Simulation modelling"],
          tech: ["C#", "WinForms", ".NET"],
        },
      },
      {
        name: "LithiSim-Alpha",
        url: "https://github.com/BlessedOfficial/LithiSim-Alpha",
        note: "Simulation engine",
        caseStudy: {
          summary: "Early C++ simulation engine with CMake builds, terminal logging, and unit tests.",
          implemented: [
            "CMake project layout for an engine prototype",
            "Terminal logging for diagnostics",
            "Unit test scaffolding around core behaviour",
          ],
          learnt: [
            "Reproducible builds matter early for engine work",
            "Logging and tests pay off before features pile up",
          ],
          concepts: ["CMake", "Simulation engines", "Unit testing", "Logging"],
          tech: ["C++", "CMake", "Testing"],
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
          concepts: ["WinForms", "Event-driven UI", "Simulation modelling"],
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
    ],
  },
  {
    id: "github-workflow",
    name: "GitHub Workflow",
    accent: "#1a1c1e",
    summary: "Version control, iterative refactors, and GitHub repos (mostly private) documenting how projects evolve over time.",
    caseStudy: {
      summary:
        "Using Git and GitHub as an engineering log — iterative refactors and commit history across private coursework and client repos, plus selected public sites.",
      implemented: [
        "BlessedOfficial GitHub account organising coursework and systems repos (largely private)",
        "cpp-tic-tac-toe commit history as a deliberate OOP refactor narrative",
        "dev_portfolio as a living React site versioned on GitHub",
        "Coursework and client work kept in tracked repositories with controlled access",
      ],
      learnt: [
        "Commits can teach — history is part of the engineering record even when the repo is private",
        "Small iterative refactors beat one giant rewrite",
        "Clear naming, READMEs, and structure still matter on private repos shared with collaborators or assessors",
      ],
      concepts: [
        "Git branching & history",
        "Incremental refactoring",
        "Private repo workflow",
        "Commit messaging as documentation",
        "Iterative design",
      ],
      tech: ["Git", "GitHub"],
    },
    courses: [{ name: "Introduction to Computer Science", note: "TSU · Semester 1" }],
    github: [
      {
        name: "BlessedOfficial",
        url: PROFILE.github,
        note: "Profile · mostly private repositories",
        caseStudy: {
          summary:
            "GitHub profile organising systems, coursework, and product-adjacent repos — most repositories remain private.",
          implemented: [
            "Organised repositories across C#, C++, Python, and web work under one account",
            "Profile used as the entry point for language hubs and topic pages",
            "Private access for coursework and client code where needed",
          ],
          learnt: [
            "A clean profile is part of professional presentation",
            "Repos by language/domain helps visitors find the right work",
            "Private by default is appropriate for client and graded coursework",
          ],
          concepts: ["Private repo organisation", "GitHub profile hygiene", "Access control"],
          tech: ["GitHub"],
        },
      },
      {
        name: "cpp-tic-tac-toe",
        url: "https://github.com/BlessedOfficial/cpp-tic-tac-toe",
        note: "Commit history as a refactor log",
        caseStudy: {
          summary:
            "Tic-Tac-Toe used as a refactor showcase — procedural start, then OOP and cleaner architecture documented in Git.",
          implemented: [
            "Core game loop with win / draw detection",
            "Progressive commits toward classes and modules",
            "History that shows the journey, not only the final file tree",
          ],
          learnt: [
            "Simple domains still prove engineering skill",
            "Git history can be a teaching artefact",
          ],
          concepts: ["OOP refactoring", "Git-driven iteration", "Incremental design"],
          tech: ["C++", "Git", "OOP"],
        },
      },
      {
        name: "dev_portfolio",
        url: "https://github.com/BlessedOfficial/dev_portfolio",
        note: "This site",
        caseStudy: {
          summary: "This portfolio — React site with collection case studies, language hubs, and education curriculum.",
          implemented: [
            "Versioned React + Vite + Tailwind portfolio",
            "Case-study project and topic pages kept in sync with data files",
            "Iterative UI polish tracked in Git",
          ],
          learnt: [
            "Content-driven components scale better than one-off pages",
            "Portfolio UX should teach what was built and learnt",
          ],
          concepts: ["Content-driven React", "Case-study IA", "Continuous delivery of a personal site"],
          tech: ["React", "TypeScript", "Vite", "GitHub"],
        },
      },
    ],
  },
  {
    id: "system-architecture",
    name: "System Architecture",
    accent: "#68217A",
    summary: "System design from university modules through to production platforms with auth, APIs, and data layers.",
    caseStudy: {
      summary:
        "From System Analysis and OOP coursework to production platforms — APIs, multi-role data, payments, and media backends.",
      implemented: [
        "GameStore.API as a first REST + EF Core architecture",
        "Accolink multi-role housing platform on Supabase",
        "AmpEx ticketing flows with Stripe checkout",
        "You & Me Gallery with Railway API and Cloudflare R2 media",
      ],
      learnt: [
        "Architecture shows up as boundaries: auth, data, payments, storage",
        "University UML / analysis maps onto real product modules",
        "Production systems need clear client–server and storage splits",
      ],
      concepts: [
        "System analysis & UML",
        "REST API architecture",
        "Multi-role platforms",
        "Payment integration boundaries",
        "Object storage pipelines",
        "Client–server design",
      ],
      tech: ["ASP.NET Core", "Supabase", "Stripe", "Railway", "Cloudflare R2"],
    },
    courses: [
      { name: "System Analysis", note: "TSU · Semester 3" },
      { name: "Object-Oriented Programming", note: "TSU · Semester 3" },
      { name: "Web Application Development", note: "TSU · Semester 4" },
      { name: "Databases", note: "TSU · Semester 3" },
    ],
    github: [
      {
        name: "GameStore.API",
        url: "https://github.com/BlessedOfficial/GameStore.API",
        note: "REST API architecture",
        caseStudy: {
          summary: "Game catalog REST API — endpoints, EF Core, DI, and DTOs as a first backend architecture.",
          implemented: [
            "CRUD REST endpoints for catalog resources",
            "EF Core persistence and DI wiring",
            "DTO-shaped request/response contracts",
          ],
          learnt: [
            "APIs need clear layers early — routing, domain, data",
            "DTOs keep persistence models from leaking to clients",
          ],
          concepts: ["REST", "EF Core", "Dependency injection", "DTOs"],
          tech: ["ASP.NET Core", "C#", "SQL Server"],
        },
      },
    ],
    live: [
      fromProject("ACCOLINK", "Supabase · multi-role platform"),
      fromProject("AMPEX", "Stripe · ticketing flows"),
      fromProject("YOU & ME GALLERY", "Railway API · R2 storage"),
    ].filter(Boolean) as TopicLink[],
  },
  {
    id: "concept",
    name: "Concept",
    accent: "#8a6d3b",
    summary:
      "Concept-to-MVP product work — brand architecture and platform vision before every module ships, led by Amalgamate.",
    caseStudy: {
      summary:
        "Concept studio and product vision work — turning a brand idea into a credible architecture and pitchable preview without shipping the full platform first.",
      implemented: [
        "Amalgamate concept site as a Vercel preview for a global creative engineering studio",
        "Multi-vertical narrative across brand, commerce, mobile, and insight",
        "Roadmap thinking for MedusaJS commerce and Supabase-backed content",
      ],
      learnt: [
        "A strong concept still needs a believable technical path",
        "Editorial UI and restraint sell luxury positioning better than effects",
        "Concept work is real engineering when architecture is explicit",
      ],
      concepts: [
        "Brand architecture",
        "Concept-to-MVP roadmap",
        "Headless commerce vision",
        "Editorial UI systems",
        "Pitchable product previews",
      ],
      tech: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    },
    courses: [
      { name: "System Analysis", note: "TSU · requirements & modelling" },
      { name: "Entrepreneurship Economics", note: "TSU · product & market framing" },
    ],
    live: [fromProject("AMALGAMATE", "Studio concept · Vercel preview")].filter(Boolean) as TopicLink[],
  },
];

export function getSkillTopic(id: string): SkillTopic | undefined {
  return SKILL_TOPICS.find((topic) => topic.id === id);
}

export function skillTopicPath(id: string): string {
  return `/topics/${id}`;
}
