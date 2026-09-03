export type ExperienceRole = {
  id: string;
  title: string;
  organization: string;
  /** Distinct accent for this career path on the timeline */
  accent: string;
  location?: string;
  locationType?: string;
  employmentType?: string;
  startMonth: string;
  startYear: string;
  endMonth?: string;
  endYear?: string;
  current?: boolean;
  highlights: string[];
};

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: "you-me-africa",
    title: "Solo Developer",
    organization: "You & Me Africa",
    accent: "#c45c26",
    locationType: "Remote",
    employmentType: "Contract",
    startMonth: "February",
    startYear: "2026",
    current: true,
    highlights: [
      "Sole developer for You & Me Africa event experiences — landing pages, gallery, and related product surfaces",
      "Shipped and maintain the You & Me Africa event site and the live memory gallery at gallery.youandmeafrica.com",
      "Own end-to-end delivery: UI, integrations, deploys, and ongoing iteration for cultural gathering events",
    ],
  },
  {
    id: "ampex",
    title: "Solo Developer",
    organization: "AmpEx",
    accent: "#0d7377",
    locationType: "Remote",
    employmentType: "Contract",
    startMonth: "December",
    startYear: "2025",
    current: true,
    highlights: [
      "Sole developer for the AmpEx event ticketing platform and related tooling",
      "Built and continue to evolve discovery, checkout, and organiser-facing flows on ampex.store",
      "Also shipping the Expo check-in mobile app for on-site event operations",
    ],
  },
  {
    id: "amalgamate",
    title: "Web Design Services",
    organization: "Amalgamate",
    accent: "#8a6d3b",
    locationType: "Remote",
    employmentType: "Freelance",
    startMonth: "January",
    startYear: "2026",
    current: true,
    highlights: [
      "Lead half of the Amalgamate concept build — brand-facing web design and frontend craft for the studio vision",
      "Designed and implemented editorial UI for the Amalgamate Vercel preview as a pitchable product surface",
      "Shape the visual system, layout, and interaction language for a multi-vertical creative engineering studio concept",
    ],
  },
  {
    id: "jobscape",
    title: "Tech Co-founder",
    organization: "Jobscape",
    accent: "#2c4a6e",
    locationType: "Remote",
    employmentType: "Founder",
    startMonth: "June",
    startYear: "2025",
    current: true,
    highlights: [
      "Tech co-founder responsible for product architecture and the Expo React Native mobile app",
      "Define technical direction for job discovery and application flows on mobile",
      "Own engineering delivery from prototype through public repository and ongoing development",
    ],
  },
  {
    id: "oasis-stem",
    title: "STEM Educator for A/O Level Curriculum",
    organization: "Oasis College",
    accent: "#5c4a3a",
    locationType: "On-site",
    employmentType: "Full-time",
    startMonth: "June",
    startYear: "2022",
    endMonth: "August",
    endYear: "2023",
    current: false,
    highlights: [
      "Taught A/O Level Mathematics, Physics, and Biology to both Cambridge and ZIMSEC curriculum classes",
      "Designed engaging lesson plans and activities to foster conceptual understanding and practical application of STEM concepts",
      "Utilized interactive teaching methods, incorporating technology and hands-on experiments to enhance student learning",
      "Conducted regular assessments and provided constructive feedback to monitor student progress",
      "Collaborated with colleagues to align teaching strategies and share best practices for effective STEM education",
      "Enhanced student outcomes by 20% through data-driven instruction, creating personalized learning plans based on detailed analysis of comprehensive records and progress reports",
    ],
  },
];

export function formatRolePeriod(role: ExperienceRole): string {
  const start = `${role.startMonth} ${role.startYear}`;
  if (role.current) return `${start} — Present`;
  if (role.endMonth && role.endYear) return `${start} — ${role.endMonth} ${role.endYear}`;
  return start;
}
