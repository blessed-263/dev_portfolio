import { ArrowUpRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROJECTS, PROJECT_CATEGORIES, formatProjectStatus, type Project } from "../data/projects";
import { CountUp } from "./CountUp";

const STATUS_FILTERS = ["ALL", "LIVE", "IN_PROGRESS", "CONCEPT", "PROPOSAL"] as const;

function statusBadgeClass(status: Project["status"]) {
  if (status === "LIVE") {
    return "bg-[var(--color-text-primary)] text-[var(--color-bg)]";
  }
  if (status === "IN_PROGRESS") {
    return "border border-[var(--color-text-primary)] text-[var(--color-text-primary)] bg-black/[0.04]";
  }
  if (status === "CONCEPT") {
    return "border border-dashed border-[var(--color-text-primary)] text-[var(--color-text-primary)] bg-black/[0.03]";
  }
  return "border border-[var(--color-border)] text-[var(--color-text-secondary)]";
}

function CaseSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-primary)] mb-3 border-b border-[var(--color-border)] pb-2">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-text-primary)]" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<(typeof STATUS_FILTERS)[number]>("ALL");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesStatus = statusFilter === "ALL" || project.status === statusFilter;
      const matchesCategory = categoryFilter === "ALL" || project.category === categoryFilter;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.tech.some((t) => t.toLowerCase().includes(q)) ||
        project.concepts.some((c) => c.toLowerCase().includes(q)) ||
        project.implemented.some((i) => i.toLowerCase().includes(q)) ||
        project.learnt.some((l) => l.toLowerCase().includes(q));
      return matchesStatus && matchesCategory && matchesQuery;
    });
  }, [query, statusFilter, categoryFilter]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 px-6 md:px-12 border-t border-[var(--color-border)] relative">
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-4">
              Selected Work — 2026
            </p>
            <h2 className="font-serif text-5xl md:text-7xl tracking-tighter leading-none">
              Collection
            </h2>
            <p className="mt-4 font-sans text-sm text-[var(--color-text-secondary)] max-w-md">
              <CountUp value={filtered.length} pad={2} className="font-mono text-[var(--color-text-primary)]" />
              {" "}of{" "}
              <CountUp value={PROJECTS.length} pad={2} className="font-mono text-[var(--color-text-primary)]" />
              {" "}projects in view
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              size={14}
              className="absolute left-0 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, tech, concepts..."
              className="w-full bg-transparent border-b border-[var(--color-border)] py-3 pl-6 font-sans text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:border-[var(--color-text-primary)] transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`font-sans text-[10px] tracking-[0.15em] px-4 py-2 border transition-colors ${
                status === "CONCEPT" || status === "IN_PROGRESS" ? "normal-case" : "uppercase"
              } ${
                statusFilter === status
                  ? "bg-[var(--color-text-primary)] text-[var(--color-bg)] border-[var(--color-text-primary)]"
                  : "border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-primary)] hover:text-[var(--color-text-primary)]"
              }`}
            >
              {status === "ALL" ? "ALL" : formatProjectStatus(status)}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-16 pb-4 border-b border-[var(--color-border)]">
          <button
            type="button"
            onClick={() => setCategoryFilter("ALL")}
            className={`font-sans text-[10px] uppercase tracking-[0.15em] px-3 py-1.5 rounded-full border transition-colors ${
              categoryFilter === "ALL"
                ? "bg-black/5 border-[var(--color-text-primary)] text-[var(--color-text-primary)]"
                : "border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            All Categories
          </button>
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setCategoryFilter(category)}
              className={`font-sans text-[10px] uppercase tracking-[0.15em] px-3 py-1.5 rounded-full border transition-colors ${
                categoryFilter === category
                  ? "bg-black/5 border-[var(--color-text-primary)] text-[var(--color-text-primary)]"
                  : "border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => setSelectedProject(project)}
                className="flex flex-col group cursor-pointer"
              >
                <div className="bg-[var(--color-surface)] p-5 md:p-6 relative overflow-hidden border border-[var(--color-border)] flex flex-col justify-between h-[340px] md:h-[380px]">
                  <div className="flex justify-between items-start z-10">
                    <span className="font-sans text-[10px] uppercase tracking-[0.15em] px-2 py-1 border border-[var(--color-border)] text-[var(--color-text-secondary)]">
                      {project.category}
                    </span>
                    <span
                      className={`font-sans text-[10px] tracking-[0.15em] px-2 py-1 ${statusBadgeClass(project.status)} ${
                        project.status === "CONCEPT" || project.status === "IN_PROGRESS"
                          ? "normal-case"
                          : "uppercase"
                      }`}
                    >
                      {formatProjectStatus(project.status)}
                    </span>
                  </div>

                  <div className="absolute inset-x-5 md:inset-x-6 top-16 bottom-16 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale opacity-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out"
                    />
                  </div>

                  <div className="z-10 mt-auto flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-sans text-lg md:text-xl uppercase tracking-wider text-[var(--color-text-primary)]">
                        {project.title}
                      </h3>
                      <p className="font-serif italic text-sm text-[var(--color-text-secondary)]">
                        {project.year} · Case study
                      </p>
                    </div>
                    <span className="shrink-0 w-10 h-10 flex items-center justify-center rounded-full border border-[var(--color-border)] group-hover:bg-[var(--color-text-primary)] group-hover:text-[var(--color-bg)] group-hover:border-[var(--color-text-primary)] transition-colors">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="font-sans text-sm text-[var(--color-text-secondary)] py-16 text-center">
            No projects match your filters.
          </p>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6 md:p-10 text-[var(--color-text-primary)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-case-title"
              className="relative w-full max-w-5xl bg-[var(--color-surface)] border border-[var(--color-border)] h-[92vh] sm:h-auto sm:max-h-[88vh] overflow-y-auto shadow-2xl"
              initial={{ opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, y: 24, clipPath: "inset(100% 0 0 0)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-md border border-[var(--color-border)] hover:bg-black hover:text-white transition-colors"
                aria-label="Close project details"
              >
                <X size={20} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-full">
                <div className="lg:col-span-5 relative h-52 sm:h-64 lg:h-auto lg:min-h-full overflow-hidden bg-[var(--color-bg)]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[var(--color-surface)]/40" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:hidden text-white">
                    <p
                      className={`font-sans text-[10px] tracking-[0.2em] mb-2 ${
                        selectedProject.status === "CONCEPT" ||
                        selectedProject.status === "IN_PROGRESS"
                          ? "normal-case"
                          : "uppercase"
                      }`}
                    >
                      {formatProjectStatus(selectedProject.status)} — {selectedProject.year}
                    </p>
                    <p className="font-serif text-3xl tracking-tighter">{selectedProject.title}</p>
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col">
                  <div className="mb-6 pr-10">
                    <div
                      className={`hidden lg:block font-sans text-[10px] tracking-[0.2em] text-[var(--color-text-secondary)] mb-3 ${
                        selectedProject.status === "CONCEPT" ||
                        selectedProject.status === "IN_PROGRESS"
                          ? "normal-case"
                          : "uppercase"
                      }`}
                    >
                      {formatProjectStatus(selectedProject.status)} — {selectedProject.year} ·{" "}
                      {selectedProject.category}
                    </div>
                    <h2
                      id="project-case-title"
                      className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-tighter mb-4"
                    >
                      {selectedProject.title}
                    </h2>
                    <p className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-xl">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-8 mb-10">
                    <CaseSection title="Implemented" items={selectedProject.implemented} />
                    <CaseSection title="Learnt" items={selectedProject.learnt} />

                    <section>
                      <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-primary)] mb-3 border-b border-[var(--color-border)] pb-2">
                        Concepts
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.concepts.map((concept) => (
                          <span
                            key={concept}
                            className="font-sans text-xs px-3 py-1.5 border border-[var(--color-border)] text-[var(--color-text-secondary)] bg-black/[0.03]"
                          >
                            {concept}
                          </span>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-primary)] mb-3 border-b border-[var(--color-border)] pb-2">
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tech.map((tech) => (
                          <span
                            key={tech}
                            className="font-sans text-xs px-3 py-1 border border-[var(--color-border)] rounded-full text-[var(--color-text-secondary)] bg-black/5"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </section>
                  </div>

                  <div className="mt-auto pt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className="directional-link inline-flex items-center gap-2 font-sans text-sm pb-1 border-b border-[var(--color-text-primary)] text-[var(--color-text-primary)]"
                    >
                      {selectedProject.link.includes("github.com")
                        ? "View on GitHub"
                        : "View Live Project"}{" "}
                      <ArrowUpRight size={16} />
                    </a>
                    {selectedProject.repoUrl && (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="directional-link inline-flex items-center gap-2 font-sans text-sm pb-1 border-b border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-text-primary)] transition-colors"
                      >
                        View on GitHub <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
