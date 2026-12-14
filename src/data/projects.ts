export type Project = {
  title: string;
  category: string;
  year: string;
  status: "LIVE" | "PROPOSAL" | "CONCEPT" | "IN_PROGRESS";
  image: string;
  link: string;
  /** Optional source repo when `link` points at the live product */
  repoUrl?: string;
  description: string;
  tech: string[];
  /** What shipped in the build */
  implemented: string[];
  /** Skills and lessons from building it */
  learnt: string[];
  /** Core CS / product / engineering concepts */
  concepts: string[];
  /** Omit from public listings until ready */
  hidden?: boolean;
};

export function formatProjectStatus(status: Project["status"]): string {
  if (status === "CONCEPT") return "concept";
  if (status === "IN_PROGRESS") return "In Progress";
  return status;
}

export function getProjectSlug(project: Project | string): string {
  const title = typeof project === "string" ? project : project.title;
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => getProjectSlug(project) === slug);
}

const ALL_PROJECTS: Project[] = [
  {
    title: "LASA",
    category: "Nonprofit",
    year: "2026",
    status: "PROPOSAL",
    image: "/projects/lasa.webp",
    link: "https://lasa-five.vercel.app/index.html",
    description:
      "A nonprofit website proposal for Lawyers for the Arts South Africa (LASA) — legal education and advocacy for creatives, with programmes, media coverage, and clear pathways to legal support. Public benefit and Section 18A positioning; not a law firm.",
    tech: ["HTML", "CSS", "JavaScript", "Vercel"],
    implemented: [
      "Full organizational site for LASA with hero, programmes, audience, sponsors, and media",
      "Clear CTAs for legal support and programmes without presenting LASA as a law firm",
      "Editorial storytelling for advocacy, IP education, and creative-sector partnerships",
      "Vercel preview deploy for client and stakeholder review",
    ],
    learnt: [
      "Nonprofit sites need trust, clarity, and accurate legal framing above flash",
      "Balancing arts warmth with institutional credibility in type and layout",
      "Structuring multi-audience content (artists, partners, media) on one homepage",
    ],
    concepts: [
      "Nonprofit information architecture",
      "Advocacy / education marketing",
      "Trust-centred institutional UI",
      "Section storytelling",
      "Client proposal workflow",
    ],
  },
  {
    title: "ELTIAR WELLNESS",
    category: "Events",
    year: "2026",
    status: "PROPOSAL",
    image: "/projects/eltiar.webp",
    link: "https://eltiar.vercel.app/",
    description:
      "A polished website proposal for Eltiar Wellness, a holistic movement brand centered on Pilates, breathwork, sound baths, community, and embodied living. This concept was presented as a client proposal and was not used by the client.",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Lucide"],
    implemented: [
      "Full wellness brand proposal site (Pilates, breathwork, sound baths, community)",
      "Section flow for offerings, atmosphere, and call-to-action",
      "Soft motion and iconography suited to a holistic movement brand",
      "Vercel-hosted proposal URL for client review",
    ],
    learnt: [
      "How to pitch a complete visual + UX direction before a client commits",
      "Matching motion and tone to wellness / embodied living brands",
      "Accepting proposal outcomes — shipping a strong concept even when unused",
      "Packaging a site so non-technical clients can evaluate it quickly",
    ],
    concepts: [
      "Client proposal workflow",
      "Brand moodboarding in code",
      "Landing page narrative arcs",
      "Icon systems (Lucide)",
      "Soft-motion interaction design",
      "Pitchable MVP sites",
    ],
  },
  {
    title: "REOXY",
    category: "Business",
    year: "2026",
    status: "LIVE",
    image: "/projects/reoxy.webp",
    link: "https://reoxy.co.zw/",
    description:
      "AO ReOxy — a live platform for certified translations and official receipts that are sealed, dated, and verifiable. Built for universities, embassies, employers, and visa files that need institution-grade paperwork.",
    tech: ["React", "TypeScript", "Vite", "Vercel"],
    implemented: [
      "Marketing site and product framing for certified document services",
      "Quote and sign-in pathways into the ReOxy portal",
      "Clear positioning for universities, embassies, notaries, and employers",
      "Production deploy at reoxy.co.zw",
    ],
    learnt: [
      "Trust-heavy services need restrained UI and precise copy",
      "Document products sell verification and acceptance, not decoration",
      "Shipping a live Zimbabwe-facing service under real institutional constraints",
    ],
    concepts: [
      "Institutional trust design",
      "Service + portal product split",
      "Conversion for B2B document services",
      "Verification-oriented UX",
      "Production deployment",
    ],
  },
  {
    title: "REOXY SHOP",
    category: "Business",
    year: "2026",
    status: "LIVE",
    image: "/projects/reoxy-shop.webp",
    link: "https://shop.reoxy.co.zw/",
    description:
      "ReOxy merch — a live storefront at shop.reoxy.co.zw for apparel and brand drops, with country jersey heroes across the entry experience. Separate from the certified-docs product at reoxy.co.zw.",
    tech: ["React", "TypeScript", "Vite", "Vercel"],
    implemented: [
      "Live merch shop at shop.reoxy.co.zw",
      "Country jersey hero entry (Zimbabwe and Kenya drops) before shop",
      "Product-led storefront path for apparel and brand drops",
    ],
    learnt: [
      "Splitting a service brand and a merch brand across related domains",
      "Shipping a commerce site iteratively while drops and inventory are still forming",
      "Letting product photography and wallpaper rotation carry the first impression for apparel",
    ],
    concepts: [
      "Merch / apparel e-commerce",
      "Brand drop storefront UX",
      "Multi-domain product architecture",
      "Product photography as hero",
      "Iterative shipping under a live brand",
    ],
  },
  {
    title: "MACROBANDS",
    category: "Business",
    year: "2026",
    status: "LIVE",
    image: "/projects/macrobands-card.webp",
    link: "https://www.macrobands.co.za/",
    description:
      "A customs clearing and border logistics website for Macrobands Pvt Ltd, headquartered in Beitbridge. The site positions the company across the SA-Zimbabwe corridor, covering customs brokering, road freight, supply chain strategy, and route visibility from Musina through Beitbridge to Harare, Mutare, Chirundu, and Nyamapanda.",
    tech: ["React", "Vite", "Tailwind CSS", "React Router", "Framer Motion"],
    implemented: [
      "Multi-page company site with React Router (services, corridor, contact)",
      "Service storytelling for customs brokering, road freight, and supply chain",
      "Corridor / route visibility content for Musina–Beitbridge and beyond",
      "Motion sections that keep a serious B2B tone",
      "Mobile-first layout for clients checking the site from the road",
    ],
    learnt: [
      "Translating operational logistics language into clear web copy and structure",
      "B2B trust design: clarity over flash, routes and services front-and-centre",
      "Organising multi-page marketing apps with React Router",
      "Working with a real client brand in a corridor / border-trade niche",
    ],
    concepts: [
      "Multi-page SPA routing",
      "B2B information architecture",
      "Service catalog pages",
      "Geographic / corridor storytelling",
      "Client brand systems",
      "Responsive marketing layouts",
    ],
  },
  {
    title: "AMALGAMATE",
    category: "Business",
    year: "2026",
    status: "LIVE",
    image: "/projects/amalgamate.webp",
    link: "https://site.amalgamate.co.za/",
    description:
      "Amalgamate — a web design and development studio site that takes brands from the first sketch to the live page. One team for sketch, design, build, and launch, with SEO baked into the structure so nothing gets lost between idea and site.",
    tech: ["React", "Vite", "Tailwind CSS", "Vercel"],
    implemented: [
      "Studio marketing site at site.amalgamate.co.za with sketch-to-launch narrative",
      "Services for website design, development, and SEO optimisation",
      "Selected-work and ways-to-work sections for small businesses, brands, and corporates",
      "Clear CTAs from brief through design agreement to go-live",
    ],
    learnt: [
      "Agency sites sell process clarity as much as portfolio flash",
      "Keeping design and development as one story builds trust before the brief",
      "Minimal type and one strong object can carry a full hero",
    ],
    concepts: [
      "Studio / agency marketing sites",
      "Process storytelling (sketch → design → build → launch)",
      "Service catalog IA",
      "Conversion CTAs for client intake",
      "Brand systems in code",
    ],
  },
  {
    title: "YOU & ME AFRICA",
    category: "Events",
    year: "2026",
    status: "LIVE",
    image: "/projects/you-me-africa.webp",
    link: "https://youandmeafrica.com/",
    description:
      "A warm event landing page for a cultural gathering built around music, food, conversation, and community. The page presents The Harvest Table Experience, The After Lunch Gathering, event details at Kromdraai Impact Hub in Muldersdrift, and a countdown to doors opening.",
    tech: ["React", "Vite", "Tailwind CSS", "Vercel"],
    implemented: [
      "Single-page event landing for The Harvest Table and After Lunch Gathering",
      "Event details block for Muldersdrift / Kromdraai Impact Hub (time, place, experience)",
      "Countdown to doors opening",
      "Warm photography-led layout with clear RSVP / attendance cues",
      "Production deploy at youandmeafrica.com",
    ],
    learnt: [
      "Event marketing pages: one job, one CTA, strong atmosphere",
      "Building countdown / time-sensitive UI that stays correct across timezones",
      "Pairing photography with type so the page feels cultural, not corporate",
      "Shipping a focused landing page under real event deadlines",
    ],
    concepts: [
      "Event landing pages",
      "Countdown timers",
      "Above-the-fold hierarchy",
      "Visual storytelling",
      "Conversion CTAs",
      "Static site deployment",
    ],
  },
];

/** Public listings — hidden entries stay in ALL_PROJECTS until ready to show */
export const PROJECTS: Project[] = ALL_PROJECTS.filter((project) => !project.hidden);

/** Filter tabs — fixed order, fewer broad groups */
export const PROJECT_CATEGORIES = ["Nonprofit", "Events", "Business"] as const;
