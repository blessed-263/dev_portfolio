import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { getProjectSlug, type Project } from "../data/projects";

type WorksMarqueeProps = {
  projects: Project[];
};

const ease = [0.22, 1, 0.36, 1] as const;

export function WorksMarquee({ projects }: WorksMarqueeProps) {
  // Fatten the set when few projects, then triple for a -33.333% seamless loop
  const base =
    projects.length >= 4
      ? projects
      : Array.from({ length: Math.max(4, 8 - projects.length) }, () => projects).flat();
  const loop = [...base, ...base, ...base];

  return (
    <div className="works-marquee relative w-full overflow-hidden" aria-label="Selected works marquee">
      <motion.div
        className="works-marquee-track flex w-max items-center gap-4 md:gap-5 will-change-transform"
        initial={{ opacity: 0.35 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.35, ease }}
      >
        {loop.map((project, index) => {
          const slug = getProjectSlug(project);
          const duplicate = index >= projects.length;
          const entranceIndex = index % projects.length;

          return (
            <motion.div
              key={`${slug}-${index}`}
              initial={
                index < projects.length
                  ? { opacity: 0, y: 24, scale: 0.96 }
                  : false
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.55,
                delay: 0.28 + entranceIndex * 0.08,
                ease,
              }}
            >
              <Link
                to={`/works/${slug}`}
                className="group relative block shrink-0 overflow-hidden bg-[var(--color-surface)]"
                style={{ width: "clamp(140px, 18vw, 200px)" }}
                tabIndex={duplicate ? -1 : 0}
                aria-hidden={duplicate}
              >
                <div className="aspect-[3/4] w-full">
                  <img
                    src={project.image}
                    alt={duplicate ? "" : project.title}
                    draggable={false}
                    loading={index < 6 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-2.5 md:p-3 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="font-sans text-[9px] md:text-[10px] uppercase tracking-[0.14em] text-white">
                    {project.title}
                  </p>
                  <p className="mt-0.5 font-sans text-[8px] md:text-[9px] uppercase tracking-[0.16em] text-white/65">
                    {project.status === "PROPOSAL" ? "Proposal" : project.status === "LIVE" ? "Live" : "Concept"}
                  </p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
