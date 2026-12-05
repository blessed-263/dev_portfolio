import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { getProjectSlug, type Project } from "../data/projects";

type WorksGalleryProps = {
  projects: Project[];
  compact?: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function WorksGallery({ projects, compact = false }: WorksGalleryProps) {
  return (
    <div className={`flex flex-col ${compact ? "gap-3 md:gap-4" : "gap-4 md:gap-5"}`}>
      {projects.map((project, index) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.65, delay: Math.min(index * 0.04, 0.2), ease }}
        >
          <Link
            to={`/works/${getProjectSlug(project)}`}
            className={`project-frame block w-full ${
              compact ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[4/5] sm:aspect-[16/10] md:aspect-[21/9]"
            }`}
          >
            <img
              src={project.image}
              alt={project.title}
              loading={index < 2 ? "eager" : "lazy"}
              className="absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 z-10 flex items-start justify-between gap-4 p-4 md:p-6">
              <h2 className="font-sans text-[11px] md:text-xs uppercase tracking-[0.14em] text-white drop-shadow-sm">
                {project.title}
              </h2>
              <p className="font-sans text-[11px] md:text-xs uppercase tracking-[0.14em] text-white/90 drop-shadow-sm shrink-0">
                {project.category}
              </p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
