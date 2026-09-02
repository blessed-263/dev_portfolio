export type CourseEntry = {
  name: string;
  summary: string;
};

export type SemesterEntry = {
  number: number;
  label: string;
  summary: string;
  courses: CourseEntry[];
};

export type UniversityEducation = {
  degree: string;
  institution: string;
  faculty: string;
  group: string;
  period: string;
  status: string;
  summary: string;
  semesters: SemesterEntry[];
};

/** TSU Higher IT School — curriculum overview. */
export const UNIVERSITY_EDUCATION: UniversityEducation = {
  degree: "BSc Software Engineering",
  institution: "Tomsk State University",
  faculty: 'Higher IT School — Scientific & Educational Center "Higher IT School"',
  group: "972405",
  period: "2024 — 2028",
  status: "Bachelor's · In progress",
  summary:
    "Four-semester track covering programming fundamentals, discrete math, databases, OOP, system administration, simulation modelling, machine learning, cybersecurity, web development, and software testing.",
  semesters: [
    {
      number: 1,
      label: "Semester 1",
      summary: "Computing foundations, discrete math, calculus, and first programming course in C.",
      courses: [
        {
          name: "Introduction to Computer Science",
          summary: "Number systems, information encoding, algorithms, and computing history.",
        },
        {
          name: "Mathematics for Computer Science I",
          summary: "Logic, sets, relations, combinatorics, and proof techniques.",
        },
        {
          name: "Mathematical Analysis",
          summary: "Limits, continuity, derivatives, integrals, and series.",
        },
        {
          name: "Programming Fundamentals I",
          summary: "C programming — variables, control flow, functions, arrays, and memory basics.",
        },
        {
          name: "Foreign Language",
          summary: "Academic English for technical reading and communication.",
        },
        {
          name: "History of Russia",
          summary: "Russian historical context and cultural foundations.",
        },
        {
          name: "Russian Language",
          summary: "Intermediate Russian for academic and daily use.",
        },
        {
          name: "Russian Language (Beginners)",
          summary: "Introductory Russian grammar and vocabulary.",
        },
        {
          name: "Physical Education",
          summary: "General fitness and sports electives.",
        },
        {
          name: "PE Electives",
          summary: "Chosen sport or wellness activity track.",
        },
      ],
    },
    {
      number: 2,
      label: "Semester 2",
      summary: "Linear algebra, advanced discrete math, OOP foundations, and corporate finance.",
      courses: [
        {
          name: "Algebra & Geometry",
          summary: "Vector spaces, matrices, eigenvalues, and geometric transformations.",
        },
        {
          name: "Mathematics for Computer Science II",
          summary: "Probability theory, random variables, and basic statistics.",
        },
        {
          name: "Mathematics for Computer Science III",
          summary: "Graph theory, trees, counting, and advanced discrete structures.",
        },
        {
          name: "Programming Fundamentals II",
          summary: "Pointers, dynamic memory, file I/O, structs, and introductory OOP in C++.",
        },
        {
          name: "Corporate Finance",
          summary: "Financial statements, budgeting, valuation, and corporate decision-making.",
        },
        {
          name: "Foreign Language",
          summary: "Continued academic English and technical vocabulary.",
        },
        {
          name: "History of Russia",
          summary: "Modern Russian history and social development.",
        },
        {
          name: "Life Safety",
          summary: "Workplace safety, emergency procedures, and labour regulations.",
        },
        {
          name: "Russian Language (Beginners)",
          summary: "Continued beginner Russian proficiency.",
        },
        {
          name: "PE Electives",
          summary: "Chosen sport or wellness activity track.",
        },
      ],
    },
    {
      number: 3,
      label: "Semester 3",
      summary: "Databases, C# OOP, system analysis, Linux administration, and programming language theory.",
      courses: [
        {
          name: "System Analysis",
          summary: "Requirements gathering, UML diagrams, use cases, and system modelling.",
        },
        {
          name: "Databases",
          summary: "Relational design, SQL, normalization, ER modelling, and PostgreSQL.",
        },
        {
          name: "Object-Oriented Programming",
          summary: "C# classes, inheritance, polymorphism, interfaces, and SOLID principles.",
        },
        {
          name: "System Administration Fundamentals",
          summary: "Linux shell, file systems, networking, users, permissions, and services.",
        },
        {
          name: "Programming Languages",
          summary: "Language paradigms, interpreters, functional vs imperative, and type systems.",
        },
        {
          name: "Entrepreneurship Economics",
          summary: "Startup models, market analysis, and product economics.",
        },
        {
          name: "Rhetoric",
          summary: "Technical presentations, structured argument, and public speaking.",
        },
        {
          name: "Foreign Language",
          summary: "Continued academic English for engineering contexts.",
        },
        {
          name: "PE Electives",
          summary: "Chosen sport or wellness activity track.",
        },
      ],
    },
    {
      number: 4,
      label: "Semester 4",
      summary: "Machine learning, web apps, cybersecurity, simulation modelling, and software testing.",
      courses: [
        {
          name: "Machine Learning",
          summary: "Supervised learning, scikit-learn pipelines, evaluation metrics, and ML assignments.",
        },
        {
          name: "Web Application Development",
          summary: "React frontends, REST APIs, client–server architecture, and deployment.",
        },
        {
          name: "Cybersecurity Fundamentals",
          summary: "Threat models, cryptography basics, secure coding, and vulnerability awareness.",
        },
        {
          name: "Simulation Modelling",
          summary: "Discrete-event simulation, WinForms tooling, and system behaviour modelling.",
        },
        {
          name: "Software Testing",
          summary: "Unit testing, test design, TDD workflows, and quality assurance practices.",
        },
        {
          name: "Foreign Language",
          summary: "Advanced academic English for engineering and research.",
        },
        {
          name: "Inclusive Culture in Modern Society",
          summary: "Diversity, accessibility, and inclusive practices in professional settings.",
        },
        {
          name: "PE Electives",
          summary: "Chosen sport or wellness activity track.",
        },
      ],
    },
  ],
};
