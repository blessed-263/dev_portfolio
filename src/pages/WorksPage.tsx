import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { WorksGallery } from "../components/WorksGallery";
import { CountUp } from "../components/CountUp";
import { PROJECTS, getProjectSlug } from "../data/projects";
import { SiteLayout } from "../layouts/SiteLayout";

type ViewMode = "grid" | "list";

const ease = [0.22, 1, 0.36, 1] as const;

export default function WorksPage() {
  const [view, setView] = useState<ViewMode>("grid");

  return (
    <SiteLayout>
      <div className="px-5 md:px-8 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 md:mb-14">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="font-display text-[12vw] sm:text-7xl md:text-8xl tracking-tight leading-none lowercase"
            >
              work
            </motion.h1>
            <div className="mt-4 flex items-center gap-4 font-sans text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-secondary)]">
              <button
                type="button"
                onClick={() => setView("grid")}
                className={`transition-colors ${view === "grid" ? "text-[var(--color-text-primary)]" : "hover:text-[var(--color-text-primary)]"}`}
              >
                grid
              </button>
              <span aria-hidden>/</span>
              <button
                type="button"
                onClick={() => setView("list")}
                className={`transition-colors ${view === "list" ? "text-[var(--color-text-primary)]" : "hover:text-[var(--color-text-primary)]"}`}
              >
                list
              </button>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease }}
            className="font-display text-[18vw] sm:text-8xl md:text-9xl leading-none tracking-tighter tabular-nums"
          >
            <CountUp value={PROJECTS.length} pad={2} />
          </motion.p>
        </div>

        <AnimatePresence mode="wait">
          {view === "grid" ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
            >
              <WorksGallery projects={PROJECTS} compact />
            </motion.div>
          ) : (
            <motion.ul
              key="list"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
              className="border-t border-[var(--color-border)]"
            >
              {PROJECTS.map((project, index) => (
                <li key={project.title}>
                  <Link
                    to={`/works/${getProjectSlug(project)}`}
                    className="group flex items-baseline justify-between gap-6 py-5 md:py-6 border-b border-[var(--color-border)]"
                  >
                    <div className="flex items-baseline gap-4 md:gap-8 min-w-0">
                      <span className="font-sans text-[10px] tabular-nums text-[var(--color-text-secondary)] shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-2xl md:text-4xl tracking-tight lowercase group-hover:opacity-55 transition-opacity truncate">
                        {project.title}
                      </span>
                    </div>
                    <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.14em] text-[var(--color-text-secondary)] shrink-0">
                      {project.category}
                    </span>
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </SiteLayout>
  );
}
