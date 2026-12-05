import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Link, Navigate, useParams } from "react-router-dom";
import { formatProjectStatus, getProjectBySlug } from "../data/projects";
import { SiteLayout } from "../layouts/SiteLayout";

const ease = [0.22, 1, 0.36, 1] as const;

function CaseBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-4">
        {title}
      </h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="font-sans text-sm md:text-[15px] leading-relaxed text-[var(--color-text-primary)]/80">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <Navigate to="/works" replace />;
  }

  return (
    <SiteLayout>
      <article className="pb-16">
        <div className="px-5 md:px-8 mb-8 md:mb-10">
          <Link
            to="/works"
            className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors mb-8"
          >
            <ArrowLeft size={14} aria-hidden /> Work
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          >
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-secondary)] mb-3">
                {formatProjectStatus(project.status)} · {project.year} · {project.category}
              </p>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.92] lowercase">
                {project.title}
              </h1>
            </div>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.16em] border-b border-[var(--color-text-primary)] pb-1 self-start md:self-auto"
            >
              {project.link.includes("github.com") ? "View on GitHub" : "View live"}
              <ArrowUpRight size={14} aria-hidden />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease }}
          className="px-3 md:px-5 mb-12 md:mb-16"
        >
          <div className="project-frame aspect-[4/5] sm:aspect-[16/10] md:aspect-[21/9]">
            <img src={project.image} alt={project.title} className="absolute inset-0" />
          </div>
        </motion.div>

        <div className="px-5 md:px-8 max-w-5xl">
          <p className="font-sans text-lg md:text-2xl leading-relaxed text-[var(--color-text-primary)] mb-14 md:mb-20 max-w-3xl">
            {project.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-14">
            <CaseBlock title="Implemented" items={project.implemented} />
            <CaseBlock title="Learnt" items={project.learnt} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <section>
              <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-4">
                Concepts
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.concepts.map((concept) => (
                  <span
                    key={concept}
                    className="font-sans text-xs px-3 py-1.5 border border-[var(--color-border)] text-[var(--color-text-secondary)]"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-4">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="font-sans text-xs px-3 py-1.5 border border-[var(--color-border)] text-[var(--color-text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {project.repoUrl ? (
            <div className="mt-12">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                Source on GitHub <ArrowUpRight size={14} aria-hidden />
              </a>
            </div>
          ) : null}
        </div>
      </article>
    </SiteLayout>
  );
}
