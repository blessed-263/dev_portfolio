import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { EXPERIENCE_ROLES, formatRolePeriod } from "../data/experience";
import { SiteLayout } from "../layouts/SiteLayout";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ExperiencePage() {
  return (
    <SiteLayout>
      <div className="px-5 md:px-8 pb-20 max-w-3xl">
        <Link
          to="/about"
          className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors mb-10"
        >
          <ArrowLeft size={14} aria-hidden /> About
        </Link>

        <header className="mb-12 md:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-4"
          >
            Career path · 2022 — Present
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            className="font-display text-5xl md:text-7xl tracking-tight leading-none lowercase mb-5"
          >
            experience
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease }}
            className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-md"
          >
            Solo product engineering, web design services, a tech co-founder seat — and earlier STEM teaching.
          </motion.p>
        </header>

        <ol className="relative m-0 list-none p-0 border-t border-[var(--color-border)]">
          {EXPERIENCE_ROLES.map((role, index) => (
            <motion.li
              key={role.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.24), ease }}
              className="py-10 border-b border-[var(--color-border)]"
            >
              <time className="block font-sans text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-secondary)] mb-3">
                {formatRolePeriod(role)}
                {role.current ? " · Current" : ""}
              </time>

              <h2 className="font-display text-2xl md:text-3xl tracking-tight leading-tight">
                {role.title}
              </h2>
              <p className="mt-1.5 font-sans text-sm text-[var(--color-text-primary)]">{role.organization}</p>

              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-sans text-[10px] uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
                {role.employmentType && <span>{role.employmentType}</span>}
                {role.locationType && <span>· {role.locationType}</span>}
                {role.location && <span>· {role.location}</span>}
              </div>

              <ul className="mt-5 space-y-2.5">
                {role.highlights.map((item) => (
                  <li key={item} className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </SiteLayout>
  );
}
