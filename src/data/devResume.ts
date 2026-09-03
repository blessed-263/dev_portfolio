export type SkillTrack = {
  id: string;
  name: string;
  progress: number;
  level: string;
  color: string;
  description: string;
  repoUrl?: string;
  externalUrl?: string;
  topics: string[];
  highlights: string[];
  currentFocus: string;
};

export type FrameworkSkill = {
  name: string;
  progress: number;
  status: "Comfortable" | "Building" | "Learning" | "Planned";
  note?: string;
};

export type LearningProject = {
  name: string;
  description: string;
  repoUrl: string;
  status: "Completed" | "In Progress";
  tech: string[];
  courseTitle?: string;
  courseUrl?: string;
  highlights: string[];
};

export type ShowcaseProject = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  status: "Completed" | "In Progress" | "Learning";
  repoUrl?: string;
  courseTitle?: string;
  courseUrl?: string;
  tech: string[];
  notes: string[];
  skillsShown: string[];
};

export type LanguageFramework = {
  id: string;
  name: string;
  description: string;
  progress: number;
  level: string;
  skills: FrameworkSkill[];
  toLearn: string[];
  notes: string[];
  projects: LearningProject[];
};

export type ProgrammingLanguage = {
  id: string;
  name: string;
  color: string;
  progress: number;
  level: string;
  description: string;
  repoUrl?: string;
  frameworks: LanguageFramework[];
};

export type SkillCategory = {
  category: string;
  items: { name: string; level: "Expert" | "Advanced" | "Intermediate" | "Learning" }[];
};

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  status: "Completed" | "In Progress";
  credentialUrl?: string;
  credentialLabel?: string;
  projectUrl?: string;
  projectName?: string;
  imageUrl?: string;
  certificateId?: string;
  instructor?: string;
  completedAt?: string;
  detail?: string;
};

export const DOMETRAIN_CSHARP_CERT = {
  title: "Hands-On: C# for Beginners",
  issuer: "Dometrain",
  instructor: "Nick Chapsas",
  duration: "20h 51m",
  certificateId: "9TSFK4Tdl4RHbd",
  completedAt: "June 19, 2026",
  imageUrl: "/credentials/dometrain-hands-on-csharp.png",
};

export type PinnedRepo = {
  name: string;
  description: string;
  url: string;
  language: string;
  languageColor: string;
  stars?: number;
  track: "csharp" | "cpp" | "dsa" | "python" | "other";
};

export type CvExperience = {
  role: string;
  company: string;
  period: string;
  location: string;
  type: "Freelance" | "Client Work" | "Academic" | "Leadership" | "Volunteering";
  bullets: string[];
  tech: string[];
  url?: string;
};

export type EducationEntry = {
  degree: string;
  institution: string;
  period: string;
  location: string;
  detail: string;
  coursework: string[];
};

export const GITHUB_USERNAME = "BlessedOfficial";

export const PROFILE = {
  name: "Blessed Nyathi",
  username: GITHUB_USERNAME,
  title: "Software Engineering Student · Full-Stack Developer",
  headline: "Software engineering student building toward backend and full-stack development",
  bio: "BSc Software Engineering student at Tomsk State University with hands-on experience shipping client-facing products across events, logistics, housing, and elections. Primary focus: C#, C++, WinForms, ASP.NET Core (GameStore.API), React, and system design.",
  location: "Tomsk, Russia",
  nationality: "Zimbabwe",
  email: "dev@bcodes.co.za",
  phone: "+263 77 118 2657",
  website: "https://bcodes.co.za",
  linkedin: "https://www.linkedin.com/in/blessed-nyathi/",
  leetcode: "https://leetcode.com/u/BlessedOfficial/",
  github: "https://github.com/BlessedOfficial",
  joined: "March 2026",
  education: "BSc Software Engineering — Tomsk State University (Class of 2028)",
  availability: "Open to internships, freelance, and remote roles",
};

export const CV_SUMMARY = `Software engineering student and full-stack developer with a strong backend orientation in C#, C++, and .NET, complemented by production experience in React, TypeScript, and cloud-backed deployments. I have shipped live platforms for event ticketing, customs logistics, student housing, election systems, and photo galleries — handling everything from UI polish to API design, auth flows, and third-party integrations (Stripe, Supabase, Railway, Cloudflare R2). Completed Julio Casal's ASP.NET Core YouTube course with GameStore.API on GitHub, Dometrain's Hands-On C# for Beginners, and continue advancing WinForms, EF Core, C++ simulation work, and structured DSA practice on LeetCode.`;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    items: [
      { name: "C#", level: "Learning" },
      { name: "C++", level: "Learning" },
      { name: "Python", level: "Learning" },
      { name: "JavaScript / TypeScript", level: "Learning" },
      { name: "HTML / CSS", level: "Learning" },
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { name: "ASP.NET Core / .NET", level: "Learning" },
      { name: "React", level: "Learning" },
      { name: "Vite", level: "Learning" },
      { name: "Tailwind CSS", level: "Learning" },
      { name: "Framer Motion", level: "Learning" },
      { name: "MedusaJS", level: "Learning" },
      { name: "WordPress", level: "Learning" },
    ],
  },
  {
    category: "Backend & Data",
    items: [
      { name: "REST API design", level: "Learning" },
      { name: "PostgreSQL", level: "Learning" },
      { name: "MariaDB", level: "Learning" },
      { name: "Supabase", level: "Learning" },
      { name: "Express.js", level: "Learning" },
    ],
  },
  {
    category: "DevOps & Cloud",
    items: [
      { name: "Vercel", level: "Learning" },
      { name: "Railway", level: "Learning" },
      { name: "Cloudflare R2", level: "Learning" },
      { name: "Git / GitHub", level: "Learning" },
      { name: "Resend (email)", level: "Learning" },
    ],
  },
  {
    category: "Engineering Practices",
    items: [
      { name: "Simulation modelling", level: "Learning" },
      { name: "Cybersecurity awareness", level: "Learning" },
      { name: "System architecture", level: "Learning" },
      { name: "Testing & QA", level: "Learning" },
    ],
  },
];

export function skillProgressColor(progress: number) {
  if (progress >= 70) return "#3fb950";
  if (progress >= 45) return "#d29922";
  return "#f85149";
}

export const ASP_NET_COURSE = {
  title: "ASP.NET Core Full Course For Beginners",
  instructor: "Julio Casal",
  platform: "YouTube",
  url: "https://www.youtube.com/watch?v=YbRe4iIVYJk&list=PLeD0-5Hw0ZJ8U7NmCqObexO-mnuts2vi1&index=3",
  playlistUrl: "https://www.youtube.com/playlist?list=PLeD0-5Hw0ZJ8U7NmCqObexO-mnuts2vi1",
  projectName: "GameStore.API",
  projectUrl: "https://github.com/BlessedOfficial/GameStore.API",
};

export const LANGUAGE_HUBS = [
  {
    id: "csharp" as const,
    name: "C#",
    label: "C Sharp",
    accent: "#68217A",
    blurb: "Backend APIs, WinForms coursework, and .NET fundamentals.",
    summary:
      "Learning track focused on OOP, WinForms desktop apps, and ASP.NET Core Web APIs — including GameStore.API from Julio Casal's YouTube course and Dometrain's Hands-On C# certificate.",
    projects: [
      {
        id: "gamestore-api",
        name: "GameStore.API",
        tagline: "First ASP.NET Core REST API",
        description:
          "A Game Store catalog API built as the capstone of Julio Casal's ASP.NET Core Full Course For Beginners on YouTube.",
        status: "Completed" as const,
        repoUrl: ASP_NET_COURSE.projectUrl,
        courseTitle: ASP_NET_COURSE.title,
        courseUrl: ASP_NET_COURSE.playlistUrl,
        tech: ["ASP.NET Core", "C#", "EF Core", "REST", "SQL Server"],
        notes: [
          "Course project completed end-to-end from endpoints through database wiring.",
          "Introduced dependency injection, DTOs, and EF Core in a real API shape.",
        ],
        skillsShown: ["REST routing", "EF Core", "Dependency injection", "User secrets"],
      },
      {
        id: "assign12",
        name: "Assign12",
        tagline: "WinForms simulation coursework",
        description: "University simulation modelling assignment built with C# WinForms.",
        status: "Completed" as const,
        repoUrl: "https://github.com/BlessedOfficial/Assign12",
        tech: ["C#", "WinForms", ".NET"],
        notes: ["Desktop WinForms UI driving a simulation model for the coursework brief."],
        skillsShown: ["WinForms", "Simulation modelling", "Event handlers"],
      },
      {
        id: "assign13",
        name: "Assign13",
        tagline: "WinForms simulation coursework",
        description: "Follow-up university simulation modelling assignment built with C# WinForms.",
        status: "Completed" as const,
        repoUrl: "https://github.com/BlessedOfficial/Assign13",
        tech: ["C#", "WinForms", ".NET"],
        notes: ["Extended Assign12 desktop simulation patterns in WinForms."],
        skillsShown: ["WinForms", "Simulation modelling", "Event handlers"],
      },
      {
        id: "winforms-sims",
        name: "WinForms / Simulations",
        tagline: "Desktop UI coursework",
        description: "Event-driven WinForms work tied to simulation modelling modules.",
        status: "In Progress" as const,
        repoUrl: "https://github.com/BlessedOfficial/Simulations",
        tech: ["C#", "WinForms", ".NET"],
        notes: ["Practice with forms, events, and separating UI from logic."],
        skillsShown: ["WinForms", "Event handlers", "UI state"],
      },
    ] satisfies ShowcaseProject[],
  },
  {
    id: "cpp" as const,
    name: "C++",
    label: "C Plus Plus",
    accent: "#00599C",
    blurb: "Systems practice — games, simulation engines, and language fundamentals.",
    summary:
      "Early systems track: console and game logic, simulation engines, CMake builds, and memory-conscious C++ fundamentals.",
    projects: [
      {
        id: "tic-tac-toe",
        name: "Tic-Tac-Toe",
        tagline: "Skills showcase game",
        description:
          "Proof that the simplest ideas can show real skill. A C++ Tic-Tac-Toe that started as a plain implementation and is being transformed — through GitHub commit history — into OOP design, a UI-facing game, and cleaner architecture using deliberate refactoring and solid coding principles.",
        status: "In Progress" as const,
        repoUrl: "https://github.com/BlessedOfficial/cpp-tic-tac-toe",
        tech: ["C++", "OOP", "Refactoring", "UI"],
        notes: [
          "The simplest ideas can show my skills — this is not about a complex domain; it is about how the code evolves.",
          "GitHub logs document the journey: a simple procedural implementation first, then progressive refactors toward OOP.",
          "Transforming further into a UI game while keeping the core rules clear and testable.",
          "Each step applies refactoring and coding principles — separation of concerns, readable modules, and intentional structure over one-off scripts.",
        ],
        skillsShown: [
          "Simple → structured evolution",
          "OOP refactoring",
          "Git-driven iteration",
          "Game rules & state",
          "UI direction",
          "Clean coding principles",
        ],
      },
      {
        id: "lithisim",
        name: "LithiSim-Alpha",
        tagline: "Simulation engine practice",
        description: "Early simulation engine with terminal logging and unit tests.",
        status: "In Progress" as const,
        repoUrl: "https://github.com/BlessedOfficial/LithiSim-Alpha",
        tech: ["C++", "CMake", "Testing"],
        notes: ["Building toward reliable engine internals and test discipline."],
        skillsShown: ["CMake", "Logging", "Unit tests"],
      },
      {
        id: "cpp-projects",
        name: "cpp-projects",
        tagline: "Mastery study repo",
        description: "Folder-based C++ learning path — preprocessor basics and more modules ahead.",
        status: "Learning" as const,
        repoUrl: "https://github.com/BlessedOfficial/cpp-projects",
        tech: ["C++", "CMake"],
        notes: ["Tracks fundamentals module by module as skills level up."],
        skillsShown: ["Preprocessor", "Headers", "Study structure"],
      },
    ] satisfies ShowcaseProject[],
  },
];

export const PROGRAMMING_LANGUAGES: ProgrammingLanguage[] = [
  {
    id: "csharp",
    name: "C#",
    color: "#178600",
    progress: 32,
    level: "Learning",
    description:
      "Early-stage backend language — university OOP coursework, introductory WinForms, and first ASP.NET Core Web API (GameStore.API).",
    repoUrl: "https://github.com/BlessedOfficial/GameStore.API",
    frameworks: [
      {
        id: "csharp-core",
        name: "C# Language Core",
        description: "Foundational language skills applied across desktop and web coursework.",
        progress: 35,
        level: "Learning",
        skills: [
          { name: "OOP (classes, inheritance, polymorphism)", progress: 38, status: "Learning" },
          { name: "LINQ & collections", progress: 32, status: "Learning" },
          { name: "Generics & interfaces", progress: 28, status: "Learning" },
          { name: "Async / await", progress: 22, status: "Learning" },
          { name: "Exception handling & logging", progress: 30, status: "Learning" },
          { name: "File I/O & serialization", progress: 25, status: "Planned" },
        ],
        toLearn: ["Records & pattern matching", "Nullable reference types", "Unit testing with xUnit"],
        notes: [
          "Building foundations through Tomsk State University OOP modules and assignments.",
          `Completed Dometrain's ${DOMETRAIN_CSHARP_CERT.title} (${DOMETRAIN_CSHARP_CERT.instructor}, ${DOMETRAIN_CSHARP_CERT.duration}).`,
          "Still connecting classroom concepts to cleaner project structure.",
        ],
        projects: [
          {
            name: "Assign12",
            description: "WinForms simulation modelling assignment for university coursework.",
            repoUrl: "https://github.com/BlessedOfficial/Assign12",
            status: "Completed",
            tech: ["C#", "WinForms", ".NET"],
            highlights: ["WinForms desktop UI", "Simulation modelling coursework"],
          },
          {
            name: "Assign13",
            description: "Follow-up WinForms simulation modelling assignment building on Assign12.",
            repoUrl: "https://github.com/BlessedOfficial/Assign13",
            status: "Completed",
            tech: ["C#", "WinForms", ".NET"],
            highlights: ["WinForms desktop UI", "Extended simulation coursework"],
          },
        ],
      },
      {
        id: "winforms",
        name: "WinForms",
        description: "Desktop UI development for university assignments and event-driven applications.",
        progress: 28,
        level: "Learning",
        skills: [
          { name: "Form controls & layouts", progress: 32, status: "Learning" },
          { name: "Event-driven UI", progress: 30, status: "Learning" },
          { name: "Data binding basics", progress: 22, status: "Planned" },
          { name: "Dialogs, menus & navigation", progress: 26, status: "Learning" },
          { name: "User input validation", progress: 24, status: "Learning" },
          { name: "App deployment basics", progress: 15, status: "Planned" },
        ],
        toLearn: ["Custom controls", "MVVM separation for larger apps", "Localization & accessibility"],
        notes: [
          "Introductory desktop UI work through university assignments.",
          "Still getting comfortable with UI state, events, and separating presentation from logic.",
        ],
        projects: [
          {
            name: "University desktop assignments",
            description: "WinForms-based coursework tied to OOP and simulation modules.",
            repoUrl: "https://github.com/BlessedOfficial/Simulations",
            status: "In Progress",
            tech: ["C#", "WinForms", ".NET"],
            highlights: ["Form-based UX", "Event handlers", "Assignment-driven structure"],
          },
        ],
      },
      {
        id: "aspnet-core",
        name: "ASP.NET Core",
        description: "First REST API — Game Store backend built alongside Julio Casal's completed YouTube course.",
        progress: 26,
        level: "Learning",
        skills: [
          { name: "REST API design & routing", progress: 30, status: "Learning", note: "GameStore.API" },
          { name: "Controllers / endpoint mapping", progress: 28, status: "Learning" },
          { name: "Dependency injection & service lifetimes", progress: 22, status: "Learning" },
          { name: "Entity Framework Core", progress: 20, status: "Learning" },
          { name: "DTOs, validation & error responses", progress: 24, status: "Learning" },
          { name: "Configuration & user secrets", progress: 22, status: "Learning" },
          { name: "Middleware pipeline", progress: 18, status: "Planned" },
          { name: "Async data access", progress: 20, status: "Learning" },
        ],
        toLearn: [
          "JWT authentication & authorization",
          "Integration testing with WebApplicationFactory",
          "OpenAPI / Swagger documentation polish",
          "SQL Server & migrations in production",
        ],
        notes: [
          "Completed course project — GameStore.API on GitHub with CRUD endpoints for a game catalog.",
          `Finished ${ASP_NET_COURSE.instructor}'s ${ASP_NET_COURSE.title} on ${ASP_NET_COURSE.platform}.`,
          "Still practicing EF Core, DTOs, and dependency injection beyond the course baseline.",
        ],
        projects: [
          {
            name: ASP_NET_COURSE.projectName,
            description: "My first API built with ASP.NET Core — REST backend for a game store catalog.",
            repoUrl: ASP_NET_COURSE.projectUrl,
            status: "Completed",
            tech: ["ASP.NET Core", "C#", "Entity Framework Core", "REST", "SQL Server"],
            courseTitle: ASP_NET_COURSE.title,
            courseUrl: ASP_NET_COURSE.playlistUrl,
            highlights: [
              "Course capstone from Julio Casal's ASP.NET Core YouTube series",
              "CRUD endpoints for games",
              "EF Core data model & database setup",
              "Dependency injection for DbContext and services",
              "Configuration via user secrets for connection strings",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "cpp",
    name: "C++",
    color: "#f34b7d",
    progress: 22,
    level: "Learning",
    description: "Early systems track — simulation coursework, CMake basics, and folder-based study paths.",
    repoUrl: "https://github.com/BlessedOfficial/cpp-projects",
    frameworks: [
      {
        id: "cpp-core",
        name: "C++ Language Core",
        description: "Memory, STL, and language fundamentals for systems work.",
        progress: 24,
        level: "Learning",
        skills: [
          { name: "Pointers & references", progress: 26, status: "Learning" },
          { name: "STL containers & iterators", progress: 22, status: "Learning" },
          { name: "Preprocessor & headers", progress: 28, status: "Learning" },
          { name: "Memory management", progress: 18, status: "Planned" },
          { name: "Unit testing (Google Test)", progress: 20, status: "Learning" },
        ],
        toLearn: ["Move semantics", "Smart pointers deep dive", "Templates basics"],
        notes: [
          "cpp-projects repo tracks study by folder — PreprocessorBasics started, more modules ahead.",
          "Tic-Tac-Toe shows that the simplest ideas can prove skill — Git history tracks a simple start evolving into OOP, UI, and principled refactors.",
          "LithiSim-Alpha is early simulation engine practice with basic tests.",
        ],
        projects: [
          {
            name: "Tic-Tac-Toe",
            description:
              "Proof that the simplest ideas can show real skill. Started as a simple C++ implementation; GitHub commits track its transformation into OOP, a UI game, and cleaner design through refactoring and coding principles.",
            repoUrl: "https://github.com/BlessedOfficial/cpp-tic-tac-toe",
            status: "In Progress",
            tech: ["C++", "OOP", "Refactoring", "UI"],
            highlights: [
              "Simplest idea used as a skills showcase",
              "Git logs: simple implementation → OOP → UI direction",
              "Refactoring and coding principles applied step by step",
            ],
          },
          {
            name: "cpp-projects",
            description: "Tracked C++ mastery plan with modular learning folders.",
            repoUrl: "https://github.com/BlessedOfficial/cpp-projects",
            status: "In Progress",
            tech: ["C++", "CMake"],
            highlights: ["Mastery plan tracker", "PreprocessorBasics module"],
          },
          {
            name: "LithiSim-Alpha",
            description: "Simulation engine with terminal logging and unit tests.",
            repoUrl: "https://github.com/BlessedOfficial/LithiSim-Alpha",
            status: "In Progress",
            tech: ["C++", "CMake", "Testing"],
            highlights: ["Engine internals", "Test coverage", "Terminal logging units"],
          },
        ],
      },
      {
        id: "cmake",
        name: "CMake & Build Systems",
        description: "Cross-platform builds for C++ projects and simulation coursework.",
        progress: 18,
        level: "Learning",
        skills: [
          { name: "CMakeLists structure", progress: 22, status: "Learning" },
          { name: "Target linking", progress: 18, status: "Planned" },
          { name: "Build configurations", progress: 15, status: "Planned" },
        ],
        toLearn: ["FetchContent / dependencies", "CTest integration", "CI builds"],
        notes: ["Used across LithiSim-Alpha and cpp-projects for reproducible builds."],
        projects: [],
      },
    ],
  },
];

export const SKILL_TRACKS: SkillTrack[] = [
  {
    id: "csharp",
    name: "C#",
    progress: 32,
    level: "Learning",
    color: "#178600",
    description: "WinForms coursework, university OOP, and first ASP.NET Core Web API (GameStore.API).",
    repoUrl: "https://github.com/BlessedOfficial/GameStore.API",
    topics: ["WinForms", "ASP.NET Core", "EF Core", "Dependency Injection", "REST APIs", "LINQ"],
    highlights: [
      "GameStore.API — course capstone from Julio Casal's ASP.NET Core YouTube series",
      "Completed ASP.NET Core Full Course For Beginners (YouTube)",
      "Assign12/13 — WinForms simulation and related C# coursework",
    ],
    currentFocus: "EF Core, dependency injection, and API validation patterns",
  },
  {
    id: "cpp",
    name: "C++",
    progress: 22,
    level: "Learning",
    color: "#f34b7d",
    description: "Systems-oriented learning with simulation engines, CMake, and tracked mastery paths.",
    repoUrl: "https://github.com/BlessedOfficial/cpp-projects",
    topics: ["Preprocessor basics", "CMake", "STL fundamentals", "Pointers & memory", "Unit testing"],
    highlights: [
      "cpp-projects — mastery plan with folder-based learning tracks",
      "LithiSim-Alpha — simulation engine with terminal logging and tests",
      "PreprocessorBasics module and reorganised study repository",
    ],
    currentFocus: "Memory management, testing discipline, and simulation engine internals",
  },
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    progress: 18,
    level: "Learning",
    color: "#ffa657",
    description: "Pattern-based LeetCode practice targeting interview readiness and problem decomposition.",
    externalUrl: PROFILE.leetcode,
    topics: ["Arrays & hashing", "Two pointers", "Stacks & queues", "Trees", "Graphs", "Dynamic programming"],
    highlights: [
      "Active LeetCode profile — pattern-first approach to problems",
      "Focus on explaining time/space complexity for each solution",
      "Connecting DSA practice to backend and systems coursework",
    ],
    currentFocus: "Hash maps, stack patterns, and tree traversals",
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    degree: "BSc Software Engineering",
    institution: "Tomsk State University",
    period: "2024 — 2028 (expected)",
    location: "Tomsk, Russia",
    detail: "Undergraduate programme covering software design, backend systems, simulation modelling, cybersecurity, and applied engineering projects.",
    coursework: [
      "Simulation Modelling",
      "Cybersecurity",
      "Object-Oriented Programming (C#)",
      "Systems Architecture",
      "Machine Learning assignments",
    ],
  },
];

export const CV_EXPERIENCE: CvExperience[] = [
  {
    role: "Full-Stack Developer",
    company: "AmpEx",
    period: "2026 — Present",
    location: "Remote",
    type: "Client Work",
    url: "https://www.ampex.store/",
    tech: ["React", "Vite", "Tailwind CSS", "Stripe", "Framer Motion", "Vercel"],
    bullets: [
      "Built a production event ticketing platform with category browsing, live streaming entry points, and organiser checkout flows.",
      "Implemented Stripe-powered payments and a refined bag/checkout experience across hosted and organiser-branded journeys.",
      "Designed warm stone UI system with glass panels, grain textures, and responsive event discovery.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Macrobands Pvt Ltd",
    period: "2026",
    location: "Beitbridge, Zimbabwe",
    type: "Client Work",
    url: "https://www.macrobands.co.za/",
    tech: ["React", "Vite", "Tailwind CSS", "React Router", "Framer Motion"],
    bullets: [
      "Delivered a customs clearing and border logistics website covering the SA–Zimbabwe trade corridor.",
      "Structured service pages for brokering, road freight, supply chain strategy, and route visibility.",
      "Shipped a client-ready marketing site with motion-driven UX and mobile-first layout.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "You & Me Africa",
    period: "2026",
    location: "Johannesburg, South Africa",
    type: "Client Work",
    url: "https://you-me-lake.vercel.app/",
    tech: ["React", "Vite", "Tailwind CSS", "Vercel"],
    bullets: [
      "Built event landing pages for cultural gatherings with countdown timers, venue details, and experience sections.",
      "Developed gallery.youandmeafrica.com — guest photo uploads, likes, moderation, and Cloudflare R2 delivery via Railway API.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Accolink",
    period: "2026",
    location: "Zimbabwe",
    type: "Client Work",
    url: "https://accolink.co.zw/",
    tech: ["React", "Vite", "Tailwind CSS", "Supabase"],
    bullets: [
      "Created a student accommodation platform for Zimbabwean universities with search, booking flows, and landlord listings.",
      "Integrated Supabase for auth and data persistence across student and landlord user journeys.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "ZISAR Elections",
    period: "2026",
    location: "Remote",
    type: "Client Work",
    url: "https://www.zisar-elections.ru/",
    tech: ["React", "Vite", "Supabase", "Framer Motion"],
    bullets: [
      "Built a secure election portal with authentication-backed voting workflows and branded participant experience.",
      "Focused on clarity, trust signals, and structured access control for election participation.",
    ],
  },
  {
    role: "Volunteer — Foreign Student Support",
    company: "TSU Online",
    period: "2024 — Present",
    location: "Tomsk, Russia",
    type: "Volunteering",
    bullets: [
      "Help foreign students with translation, documentation guidance, orientation, and navigating essential services in Tomsk.",
      "Support integration into university life through in-person assistance and community onboarding.",
    ],
    tech: [],
  },
  {
    role: "Interact Project Director",
    company: "High School Leadership Programme",
    period: "2022 — 2023",
    location: "Zimbabwe",
    type: "Leadership",
    bullets: [
      "Coordinated service projects and team execution for school-wide leadership initiatives.",
      "Managed timelines, delegated tasks, and delivered community-facing service outcomes.",
    ],
    tech: [],
  },
];

export const SPOKEN_LANGUAGES = [
  { language: "English", level: "Native / Fluent" },
  { language: "Shona", level: "Native" },
  { language: "Ndebele", level: "Fluent" },
  { language: "Venda", level: "Conversational" },
  { language: "Russian", level: "Intermediate (B1)" },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: DOMETRAIN_CSHARP_CERT.title,
    issuer: DOMETRAIN_CSHARP_CERT.issuer,
    year: "2026",
    status: "Completed",
    instructor: DOMETRAIN_CSHARP_CERT.instructor,
    completedAt: DOMETRAIN_CSHARP_CERT.completedAt,
    certificateId: DOMETRAIN_CSHARP_CERT.certificateId,
    credentialUrl: DOMETRAIN_CSHARP_CERT.imageUrl,
    imageUrl: DOMETRAIN_CSHARP_CERT.imageUrl,
    detail: `${DOMETRAIN_CSHARP_CERT.duration} practical C# course by ${DOMETRAIN_CSHARP_CERT.instructor} — language fundamentals, hands-on exercises, and beginner-to-intermediate C# patterns.`,
  },
  {
    title: ASP_NET_COURSE.title,
    issuer: `${ASP_NET_COURSE.platform} · ${ASP_NET_COURSE.instructor}`,
    year: "2026",
    status: "Completed",
    instructor: ASP_NET_COURSE.instructor,
    credentialUrl: ASP_NET_COURSE.playlistUrl,
    credentialLabel: "Watch course",
    projectUrl: ASP_NET_COURSE.projectUrl,
    projectName: ASP_NET_COURSE.projectName,
    detail: `Completed ${ASP_NET_COURSE.instructor}'s Game Store build-along on YouTube — REST endpoints, EF Core, DI, DTOs, and async data access. Course project: ${ASP_NET_COURSE.projectName}.`,
  },
  {
    title: "BSc Software Engineering",
    issuer: "Tomsk State University",
    year: "2028",
    status: "In Progress",
    detail: "Core programme — software design, backend systems, simulation, cybersecurity",
  },
  {
    title: "Simulation Modelling",
    issuer: "Tomsk State University — Coursework",
    year: "2026",
    status: "In Progress",
    credentialUrl: "https://github.com/BlessedOfficial/Simulations",
    detail: "Assign12/13 submodules, LithiSim-Alpha engine work",
  },
  {
    title: "Cybersecurity Awareness",
    issuer: "Academic Programme",
    year: "2026",
    status: "In Progress",
    detail: "Secure development practices and threat awareness",
  },
];

export const PINNED_REPOS: PinnedRepo[] = [
  {
    name: "GameStore.API",
    description: "ASP.NET Core course capstone — Game Store REST API (Julio Casal, YouTube).",
    url: "https://github.com/BlessedOfficial/GameStore.API",
    language: "C#",
    languageColor: "#178600",
    track: "csharp",
  },
  {
    name: "Assign12",
    description: "WinForms simulation modelling coursework assignment.",
    url: "https://github.com/BlessedOfficial/Assign12",
    language: "C#",
    languageColor: "#178600",
    track: "csharp",
  },
  {
    name: "Assign13",
    description: "WinForms simulation modelling coursework assignment (follow-up to Assign12).",
    url: "https://github.com/BlessedOfficial/Assign13",
    language: "C#",
    languageColor: "#178600",
    track: "csharp",
  },
  {
    name: "cpp-tic-tac-toe",
    description: "Tic-Tac-Toe skills showcase — simple start evolving into OOP, UI, and principled refactors.",
    url: "https://github.com/BlessedOfficial/cpp-tic-tac-toe",
    language: "C++",
    languageColor: "#f34b7d",
    track: "cpp",
  },
  {
    name: "cpp-projects",
    description: "C++ mastery plan, preprocessor basics, and tracked learning paths.",
    url: "https://github.com/BlessedOfficial/cpp-projects",
    language: "C++",
    languageColor: "#f34b7d",
    track: "cpp",
  },
  {
    name: "LithiSim-Alpha",
    description: "Practical simulation engine implementation with tests and terminal logging.",
    url: "https://github.com/BlessedOfficial/LithiSim-Alpha",
    language: "C++",
    languageColor: "#f34b7d",
    track: "cpp",
  },
  {
    name: "Simulations",
    description: "Simulation modelling assignments and course repository.",
    url: "https://github.com/BlessedOfficial/Simulations",
    language: "C#",
    languageColor: "#178600",
    track: "csharp",
  },
  {
    name: "machine-learning-assignments",
    description: "Agentic ML coursework — 4 completed & marked tasks: routing, reflexion, RAG + guardrails, GSM8K eval.",
    url: "https://github.com/BlessedOfficial/machine-learning-assignments",
    language: "Python",
    languageColor: "#3572A5",
    track: "python",
  },
];

export function levelColor(level: string) {
  if (level === "Expert" || level === "Advanced") return "#3fb950";
  if (level === "Intermediate") return "#d29922";
  return "#f85149";
}
