import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { EXPERIENCE_ROLES, formatRolePeriod } from "../data/experience";

const ease = [0.22, 1, 0.36, 1] as const;

export default function ExperiencePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#e5e5e5] p-2 md:p-4 lg:p-6">
      <div className="relative w-full max-w-[880px] mx-auto bg-[var(--color-bg)] rounded-[1rem] md:rounded-[2rem] overflow-hidden bg-noise shadow-2xl border border-white/50">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 10% 0%, rgba(13,115,119,0.07), transparent 55%), radial-gradient(ellipse 60% 40% at 90% 20%, rgba(196,92,38,0.06), transparent 50%)",
          }}
          aria-hidden
        />

        <div className="relative px-6 md:px-12 py-10 md:py-14">
          <Link
            to="/#skills"
            className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors mb-12"
          >
            <ArrowLeft size={14} aria-hidden /> Expertise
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
              className="font-serif text-5xl md:text-6xl tracking-tight leading-none text-[var(--color-text-primary)] mb-5"
            >
              Experience.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease }}
              className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-md"
            >
              Solo product engineering, web design services, a tech co-founder seat — and earlier STEM teaching.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease }}
              className="mt-8 flex flex-wrap gap-x-5 gap-y-3"
              aria-label="Career path colours"
            >
              {EXPERIENCE_ROLES.map((role) => (
                <li key={role.id} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: role.accent }}
                    aria-hidden
                  />
                  <span className="font-sans text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-secondary)]">
                    {role.organization}
                  </span>
                </li>
              ))}
            </motion.ul>
          </header>

          <div className="relative">
            <div
              className="absolute left-[11px] md:left-[15px] top-3 bottom-3 w-px"
              style={{
                background:
                  "linear-gradient(180deg, #c45c26 0%, #0d7377 25%, #8a6d3b 45%, #2c4a6e 65%, #5c4a3a 100%)",
                opacity: 0.55,
              }}
              aria-hidden
            />

            <ol className="relative m-0 list-none p-0">
              {EXPERIENCE_ROLES.map((role, index) => (
                <motion.li
                  key={role.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.24), ease }}
                  className="relative pl-10 md:pl-14 pb-14 last:pb-0"
                >
                  <span
                    className="absolute left-0 top-1.5 flex h-6 w-6 md:h-8 md:w-8 items-center justify-center rounded-full bg-[var(--color-bg)]"
                    aria-hidden
                  >
                    <span
                      className="h-3 w-3 md:h-3.5 md:w-3.5 rounded-full"
                      style={{
                        backgroundColor: role.accent,
                        boxShadow: `0 0 0 4px ${role.accent}28`,
                      }}
                    />
                  </span>

                  <time
                    className="block font-sans text-[10px] uppercase tracking-[0.18em] mb-3"
                    style={{ color: role.accent }}
                  >
                    {formatRolePeriod(role)}
                    {role.current && (
                      <span className="ml-2 inline-block align-middle h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                    )}
                  </time>

                  <h2 className="font-serif text-2xl md:text-3xl tracking-tight text-[var(--color-text-primary)] leading-tight">
                    {role.title}
                  </h2>
                  <p className="mt-1.5 font-sans text-sm text-[var(--color-text-primary)]">{role.organization}</p>

                  <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-sans text-[10px] uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
                    {role.employmentType && <span>{role.employmentType}</span>}
                    {role.locationType && <span>· {role.locationType}</span>}
                    {role.location && <span>· {role.location}</span>}
                  </div>

                  <div className="mt-5 pl-4 border-l-2" style={{ borderColor: `${role.accent}66` }}>
                    <ul className="space-y-2.5">
                      {role.highlights.map((item) => (
                        <li
                          key={item}
                          className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
