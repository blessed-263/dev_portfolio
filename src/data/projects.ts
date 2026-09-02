export type Project = {
  title: string;
  category: string;
  year: string;
  status: "LIVE" | "PROPOSAL" | "CONCEPT";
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
};

export function formatProjectStatus(status: Project["status"]): string {
  return status === "CONCEPT" ? "concept" : status;
}

export const PROJECTS: Project[] = [
  {
    title: "AMALGAMATE",
    category: "Concept",
    year: "2026",
    status: "CONCEPT",
    image: "/projects/amalgamate.png",
    link: "https://amalgamate-gold.vercel.app/",
    description:
      "A global creative engineering studio concept — architecting supreme identities across brand architecture, luxury commerce, mobile experience, and strategic insight. The current Vercel preview showcases the vision; the full platform roadmap is planned for implementation.",
    tech: ["React", "Next.js", "Tailwind CSS", "Supabase", "MedusaJS", "Vercel"],
    implemented: [
      "Multi-section brand studio landing with editorial typography and section storytelling",
      "Next.js app structure prepared for commerce, studio, and insight verticals",
      "Visual system for luxury positioning — spacing, type hierarchy, and restrained motion",
      "Vercel preview deploy of the concept site as a client-facing pitch surface",
      "Architecture sketch tying MedusaJS commerce and Supabase-backed content into one studio platform",
    ],
    learnt: [
      "How to turn a studio brand into a product architecture without shipping every module first",
      "Next.js routing and layout patterns suited to multi-vertical marketing sites",
      "Balancing concept vision with a credible technical roadmap (commerce + CMS + auth later)",
      "Designing for luxury brands: quieter UI, stronger type, fewer decorative effects",
    ],
    concepts: [
      "Brand architecture",
      "Headless commerce (MedusaJS)",
      "Content + commerce split",
      "Concept-to-MVP roadmap",
      "Editorial UI systems",
      "App Router layouts",
    ],
  },
  {
    title: "AMPEX",
    category: "Events",
    year: "2026",
    status: "LIVE",
    image: "/projects/ampex.png",
    link: "https://www.ampex.store/",
    description:
      "A refined event ticketing platform for discovering and purchasing tickets across music, sports, arts, social, corporate, workshops, and parties. AmpEx supports live streaming, curated host discovery, and a polished checkout experience — whether guests buy on ampex. or on an organiser's own site.",
    tech: ["React", "Vite", "Tailwind CSS", "Stripe", "Framer Motion", "Vercel"],
    implemented: [
      "Event discovery UI across categories (music, sports, arts, corporate, workshops, parties)",
      "Ticket purchase flow with Stripe checkout integration",
      "Host / organiser discovery and event presentation surfaces",
      "Motion-driven landing and product polish with Framer Motion",
      "Responsive storefront deploy on Vercel for production traffic",
    ],
    learnt: [
      "Payment UX: keeping checkout short while staying clear about fees and confirmation",
      "Structuring multi-category catalogs without overwhelming the first screen",
      "Integrating third-party payments (Stripe) into a React SPA",
      "Using motion for hierarchy and trust, not decoration noise",
    ],
    concepts: [
      "E-commerce checkout",
      "Payment gateway integration",
      "Catalog filtering",
      "Marketplace / organiser model",
      "SPA state for purchase flows",
      "Conversion-oriented UI",
    ],
  },
  {
    title: "MACROBANDS",
    category: "Business",
    year: "2026",
    status: "LIVE",
    image: "/projects/macrobands.webp",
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
    title: "ELTIAR WELLNESS",
    category: "Events",
    year: "2026",
    status: "PROPOSAL",
    image: "/projects/eltiar.jpg",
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
    title: "YOU & ME AFRICA",
    category: "Events",
    year: "2026",
    status: "LIVE",
    image: "/projects/you-me-africa.jpg",
    link: "https://you-me-lake.vercel.app/",
    description:
      "A warm event landing page for a cultural gathering built around music, food, conversation, and community. The page presents The Harvest Table Experience, The After Lunch Gathering, event details for Rosebank, Johannesburg, and a countdown to doors opening.",
    tech: ["React", "Vite", "Tailwind CSS", "Vercel"],
    implemented: [
      "Single-page event landing for The Harvest Table and After Lunch Gathering",
      "Event details block for Rosebank, Johannesburg (time, place, experience)",
      "Countdown to doors opening",
      "Warm photography-led layout with clear RSVP / attendance cues",
      "Production deploy on Vercel for the live gathering",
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
  {
    title: "YOU & ME GALLERY",
    category: "Events",
    year: "2026",
    status: "LIVE",
    image: "/projects/you-me-gallery.jpeg",
    link: "https://gallery.youandmeafrica.com/",
    description:
      "A live event memory gallery at gallery.youandmeafrica.com for You & Me Africa gatherings. Guests browse a curated photo feed, upload memories, like approved shots, and interact through moderation tooling — with image delivery via a Railway API backed by Cloudflare R2.",
    tech: ["React", "Vite", "Tailwind CSS", "Railway", "Cloudflare R2"],
    implemented: [
      "Guest photo feed with browse, like, and upload flows",
      "Moderation path so only approved memories appear publicly",
      "Railway-hosted API for gallery operations",
      "Object storage via Cloudflare R2 for image delivery",
      "Live gallery at gallery.youandmeafrica.com for event memories",
    ],
    learnt: [
      "Full-stack photo apps: upload → store → moderate → serve",
      "Separating API (Railway) from object storage (R2) for scalable media",
      "Moderation as a product feature, not an afterthought",
      "Designing a gallery UX that feels social without becoming a full social network",
    ],
    concepts: [
      "Object storage (R2)",
      "REST API backends",
      "Content moderation workflows",
      "Client–server media pipelines",
      "Optimistic UI for likes / uploads",
      "CDN-friendly asset delivery",
    ],
  },
  {
    title: "ACCOLINK",
    category: "Platforms",
    year: "2026",
    status: "LIVE",
    image: "/projects/accolink.jpeg",
    link: "https://accolink.co.zw/",
    description:
      "A student accommodation platform for Zimbabwean universities. Accolink helps students discover verified housing, search by city or university, view trending spaces, book securely, and gives landlords a channel to list properties for reliable student tenants.",
    tech: ["React", "Vite", "Tailwind CSS", "Supabase"],
    implemented: [
      "Student-facing discovery: search by city or university, trending spaces",
      "Property listing surfaces for landlords",
      "Supabase-backed data for listings and platform content",
      "Verified housing positioning and booking-oriented flows",
      "Production site at accolink.co.zw for Zimbabwean university students",
    ],
    learnt: [
      "Two-sided marketplace thinking (students ↔ landlords)",
      "Using Supabase as a backend for listings without building a custom API from scratch",
      "Search and filter UX for location-heavy inventory",
      "Localising a product for a specific education market (Zimbabwe universities)",
    ],
    concepts: [
      "Two-sided platforms",
      "BaaS with Supabase",
      "Listing / inventory models",
      "Search & filter UX",
      "Trust & verification signals",
      "Marketplace information architecture",
    ],
  },
  {
    title: "ZISAR ELECTIONS",
    category: "Platforms",
    year: "2026",
    status: "LIVE",
    image: "/projects/zisar.jpg",
    link: "https://www.zisar-elections.ru/",
    description:
      "A secure election portal for ZISAR focused on fair and transparent voting. The platform presents election access, authentication-backed workflows, and a branded voting experience for managing participation with clarity and trust.",
    tech: ["React", "Vite", "Supabase", "Framer Motion", "Lucide"],
    implemented: [
      "Auth-backed election access and participation workflows",
      "Branded voting experience focused on clarity and trust",
      "Supabase authentication and data layer for election sessions",
      "UI states for pre-vote, active vote, and confirmation",
      "Motion and icon cues that reinforce a formal electoral tone",
    ],
    learnt: [
      "Security-sensitive UX: every screen must feel intentional and trustworthy",
      "Auth flows as the product — not a bolt-on login screen",
      "Applying cybersecurity coursework instincts to a real voting surface",
      "Communicating fairness and transparency through layout and copy",
    ],
    concepts: [
      "Authentication & session security",
      "Access control",
      "Election / ballot workflows",
      "Trust-centred interface design",
      "Supabase Auth",
      "State machines for vote status",
    ],
  },
  {
    title: "MALACHI",
    category: "Platforms",
    year: "2026",
    status: "LIVE",
    image: "/projects/malachi.png",
    link: "https://malachi-iota.vercel.app/",
    description:
      "A privacy-first personal wealth dashboard for managing wallets, ventures, invoices, and loan agreements. Malachi is positioned as a private command node for personal finance, combining local-first data control with structured documents and institutional-grade financial workflows.",
    tech: ["React", "Vite", "Tailwind CSS", "Supabase", "Redux Toolkit"],
    implemented: [
      "Dashboard for wallets, ventures, invoices, and loan agreements",
      "Redux Toolkit store for structured financial app state",
      "Supabase persistence for accounts and documents",
      "Privacy-first positioning with local-first / controlled data flows",
      "Document-oriented UI for invoices and loan agreements",
    ],
    learnt: [
      "Modelling personal finance domains (wallets, invoices, loans) in app state",
      "When Redux Toolkit earns its keep vs lighter local state",
      "Privacy as a product requirement — what you store, where, and why",
      "Building dashboards that feel like a command node, not a marketing page",
    ],
    concepts: [
      "Redux Toolkit & normalised state",
      "Domain modelling (finance)",
      "Privacy-first architecture",
      "CRUD dashboards",
      "Document workflows",
      "Local-first / controlled sync",
    ],
  },
  {
    title: "LABVS",
    category: "Platforms",
    year: "2026",
    status: "LIVE",
    image: "/projects/labvs.png",
    link: "https://labvs.app/signin",
    repoUrl: "https://github.com/blessed-263/water-app-desktop",
    description:
      "LABVS is a desktop water-lab application used every day by Lalapanzi Beverages (Shindi Still Purified Water) for laboratory workflows — authentication, sample/test handling, and quality operations that support their Midlands purified-water production. Live at labvs.app; source at github.com/blessed-263/water-app-desktop.",
    tech: ["React", "Vite", "Desktop", "Auth"],
    implemented: [
      "Authenticated sign-in flow for lab staff at labvs.app/signin",
      "Desktop water-lab application (water-app-desktop) for daily laboratory use",
      "Sample and test-oriented workflows for purified-water quality operations",
      "Production deployment supporting Lalapanzi Beverages’ Water Analysis Lab",
      "Operational tooling aligned with Shindi Still Purified Water — Safe. Pure. Odorless.",
    ],
    learnt: [
      "Building software that real lab teams depend on every working day",
      "Designing auth and desktop flows for non-developer operators (chemists, microbiologists)",
      "Shipping client production software for a beverage / water-quality business",
      "Keeping a desktop product and web sign-in surface in sync for reliable access",
    ],
    concepts: [
      "Laboratory information workflows",
      "Desktop application delivery",
      "Authentication & session access",
      "Sample / test data handling",
      "Client production software",
      "Quality-control operations",
      "Domain-driven lab UI",
    ],
  },
  {
    title: "AMPEX CHECK-IN",
    category: "Mobile",
    year: "2026",
    status: "LIVE",
    image: "/projects/ampex-check-in.png",
    link: "https://github.com/blessed-263/ampex-check-in/tree/main/mobile",
    repoUrl: "https://github.com/blessed-263/ampex-check-in",
    description:
      "Expo React Native check-in app for AmpEx events — mobile staff tooling to admit guests, validate tickets, and run door operations alongside the AmpEx ticketing platform.",
    tech: ["Expo", "React Native", "TypeScript", "AmpEx"],
    implemented: [
      "Expo mobile app under ampex-check-in/mobile for on-site event check-in",
      "Staff-facing flows to validate tickets and admit guests at the door",
      "Integration with the AmpEx event / ticketing ecosystem",
      "Cross-platform React Native delivery via Expo for iOS and Android targets",
    ],
    learnt: [
      "Event ops need a different UX than the public storefront — speed and clarity at the door",
      "Building mobile tooling that sits beside a web ticketing product",
      "Expo workflow for shipping React Native without a heavy native toolchain up front",
    ],
    concepts: [
      "Event check-in workflows",
      "Mobile staff tooling",
      "Ticket validation",
      "Expo / React Native apps",
      "Cross-platform mobile delivery",
      "Product companion apps",
    ],
  },
  {
    title: "JOBSCAPE",
    category: "Mobile",
    year: "2026",
    status: "LIVE",
    image: "/projects/jobscape.png",
    link: "https://github.com/blessed-263/Jobscape",
    description:
      "Expo React Native job-seeking mobile app — browsing and applying to opportunities with a mobile-first experience built on the Expo toolchain.",
    tech: ["Expo", "React Native", "TypeScript"],
    implemented: [
      "Expo-based React Native application for job discovery and applications",
      "Mobile-first screens for browsing opportunities and candidate actions",
      "Shared TypeScript / React patterns adapted from web work into native navigation",
      "GitHub repo (private) documenting the Jobscape mobile codebase",
    ],
    learnt: [
      "Translating product flows into thumb-friendly mobile navigation",
      "Expo conventions for screens, navigation, and app config",
      "Keeping a job marketplace UX simple enough for mobile sessions",
    ],
    concepts: [
      "Job marketplace UX",
      "Expo app structure",
      "React Native navigation",
      "Mobile-first information architecture",
      "Cross-platform TypeScript apps",
    ],
  },
];

/** Filter tabs — fixed order, fewer broad groups */
export const PROJECT_CATEGORIES = ["Events", "Platforms", "Business", "Mobile", "Concept"] as const;
