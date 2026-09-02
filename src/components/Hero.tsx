import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { PROJECTS, formatProjectStatus, type Project } from "../data/projects";
import { PROFILE } from "../data/devResume";
import { CountUp } from "./CountUp";
import { DirectionalLink } from "./DirectionalLink";

const HERO_TITLES = ["YOU & ME AFRICA", "YOU & ME GALLERY"] as const;
const HERO_PROJECTS = HERO_TITLES.map((title) => PROJECTS.find((p) => p.title === title)).filter(
  (project): project is Project => Boolean(project),
);


const ease = [0.22, 1, 0.36, 1] as const;

function statusBadgeClass(status: Project["status"]) {
  if (status === "LIVE") {
    return "bg-[var(--color-text-primary)] text-[var(--color-bg)]";
  }
  if (status === "CONCEPT") {
    return "border border-dashed border-[var(--color-text-primary)] text-[var(--color-text-primary)] bg-black/[0.03]";
  }
  return "border border-[var(--color-border)] text-[var(--color-text-secondary)]";
}

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = HERO_PROJECTS[activeIndex];

  const goPrev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + HERO_PROJECTS.length) % HERO_PROJECTS.length);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((i) => (i + 1) % HERO_PROJECTS.length);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--color-border)] px-6 md:px-12 pt-28 md:pt-32 pb-16 md:pb-20"
    >
      <div
        className="pointer-events-none absolute -right-24 top-20 h-[420px] w-[420px] rounded-full opacity-[0.35] blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(17,17,17,0.06) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 lg:items-start min-h-0">
        <div className="lg:col-span-5 flex flex-col justify-center lg:sticky lg:top-28">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-secondary)]">
              Blessed Nyathi
            </span>
            <span className="h-px w-8 bg-[var(--color-border)]" aria-hidden />
            <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--color-text-secondary)]">
              <CountUp value={PROJECTS.length} pad={2} /> projects
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="font-serif text-[clamp(4.5rem,16vw,10.5rem)] font-black leading-[0.82] tracking-tighter text-[var(--color-text-primary)]"
          >
            dev<span className="text-[var(--color-text-secondary)]">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease }}
            className="mt-5 font-serif text-xl md:text-[1.65rem] leading-snug text-[var(--color-text-primary)] max-w-md"
          >
            {PROFILE.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease }}
            className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-text-secondary)] max-w-sm"
          >
            Building live platforms for events, housing, elections, and fintech — based in {PROFILE.location}.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <DirectionalLink
              href="#projects"
              className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.18em] bg-[var(--color-text-primary)] text-[var(--color-bg)] px-5 py-2.5 rounded-full hover:opacity-85 transition-opacity"
            >
              View work
            </DirectionalLink>
            <DirectionalLink
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.18em] border border-[var(--color-border)] px-5 py-2.5 rounded-full hover:border-[var(--color-text-primary)] transition-colors"
            >
              GitHub <ArrowUpRight size={12} aria-hidden />
            </DirectionalLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease }}
          className="lg:col-span-7 flex flex-col lg:pt-16 xl:pt-20"
        >
          <div className="flex items-center justify-between gap-4 mb-5">
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
              Featured work
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-primary)] hover:text-[var(--color-text-primary)] transition-colors"
                aria-label="Previous project"
              >
                <ChevronLeft size={16} aria-hidden />
              </button>
              <span className="font-mono text-[10px] text-[var(--color-text-secondary)] tabular-nums min-w-[3.5rem] text-center">
                {String(activeIndex + 1).padStart(2, "0")} / {String(HERO_PROJECTS.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={goNext}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-primary)] hover:text-[var(--color-text-primary)] transition-colors"
                aria-label="Next project"
              >
                <ChevronRight size={16} aria-hidden />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
              className="group flex flex-col border border-[var(--color-border)] bg-[var(--color-surface)] h-[360px] sm:h-[400px] md:h-[440px] relative overflow-hidden"
            >
              <div className="flex justify-between items-start p-5 md:p-6 z-10">
                <span className="font-sans text-[10px] uppercase tracking-[0.15em] px-2 py-1 border border-[var(--color-border)] text-[var(--color-text-secondary)]">
                  {project.category}
                </span>
                <span
                  className={`font-sans text-[10px] tracking-[0.15em] px-2 py-1 ${statusBadgeClass(project.status)} ${
                    project.status === "CONCEPT" ? "normal-case" : "uppercase"
                  }`}
                >
                  {formatProjectStatus(project.status)}
                </span>
              </div>

              <div className="absolute inset-x-5 md:inset-x-6 top-[4.5rem] bottom-[5.5rem] overflow-hidden bg-[#f8f8f8]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain object-center grayscale opacity-90 group-hover:scale-[1.03] group-hover:grayscale-0 transition-all duration-700 ease-out"
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 z-10 flex items-end justify-between gap-4 bg-gradient-to-t from-[var(--color-surface)] via-[var(--color-surface)] to-transparent pt-10">
                <div className="min-w-0">
                  <h2 className="font-sans text-lg md:text-xl uppercase tracking-wider text-[var(--color-text-primary)] truncate">
                    {project.title}
                  </h2>
                  <p className="font-serif italic text-sm text-[var(--color-text-secondary)]">{project.year}</p>
                </div>
                <span className="shrink-0 w-10 h-10 flex items-center justify-center rounded-full border border-[var(--color-border)] group-hover:bg-[var(--color-text-primary)] group-hover:text-[var(--color-bg)] group-hover:border-[var(--color-text-primary)] transition-colors">
                  <ArrowUpRight size={16} aria-hidden />
                </span>
              </div>
            </motion.a>
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-center gap-2">
            {HERO_PROJECTS.map((item, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${item.title}`}
                  aria-current={active ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active
                      ? "w-8 bg-[var(--color-text-primary)]"
                      : "w-1.5 bg-[var(--color-border)] hover:bg-[var(--color-text-secondary)]"
                  }`}
                />
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
