import { ArrowLeft, ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { LanguageLogo } from "../components/LanguageLogo";
import {
  GITHUB_PROFILE_URL,
  getLanguageHub,
  type LanguageAssignment,
  type LanguageHubId,
  type LanguageLink,
} from "../data/languageHubs";
import { GITHUB_USERNAME } from "../data/devResume";

function CaseSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="font-sans text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-primary)] mb-2.5 border-b border-[var(--color-border)] pb-1.5">
        {title}
      </h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-2.5 font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed"
          >
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-text-primary)]" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function LinkRow({ item }: { item: LanguageLink }) {
  const inner = (
    <>
      <div className="min-w-0">
        <span className="font-serif text-lg tracking-tight">{item.name}</span>
        {item.note && (
          <p className="font-sans text-xs text-[var(--color-text-secondary)] mt-0.5">{item.note}</p>
        )}
      </div>
      {item.url && (
        <ArrowUpRight size={14} className="shrink-0 text-[var(--color-text-secondary)]" aria-hidden />
      )}
    </>
  );

  if (item.url) {
    return (
      <li className="border-b border-[var(--color-border)] last:border-0">
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="flex items-baseline justify-between gap-4 py-3 hover:opacity-60 transition-opacity"
        >
          {inner}
        </a>
      </li>
    );
  }

  return (
    <li className="flex items-baseline justify-between gap-4 py-3 border-b border-[var(--color-border)] last:border-0">
      {inner}
    </li>
  );
}

function CaseStudyRow({ item }: { item: LanguageLink }) {
  const [open, setOpen] = useState(false);
  const study = item.caseStudy!;

  return (
    <li className="border-b border-[var(--color-border)] last:border-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-start justify-between gap-4 py-3 text-left hover:opacity-70 transition-opacity"
      >
        <div className="min-w-0">
          <span className="font-serif text-lg tracking-tight">{item.name}</span>
          {item.note && (
            <p className="font-sans text-xs text-[var(--color-text-secondary)] mt-0.5">{item.note}</p>
          )}
        </div>
        <ChevronDown
          size={16}
          className={`shrink-0 mt-1 text-[var(--color-text-secondary)] transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5 pt-1 flex flex-col gap-6">
              <p className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {study.summary}
              </p>

              <CaseSection title="Implemented" items={study.implemented} />
              <CaseSection title="Learnt" items={study.learnt} />

              <section>
                <h3 className="font-sans text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-primary)] mb-2.5 border-b border-[var(--color-border)] pb-1.5">
                  Concepts
                </h3>
                <div className="flex flex-wrap gap-2">
                  {study.concepts.map((concept) => (
                    <span
                      key={concept}
                      className="font-sans text-xs px-3 py-1.5 border border-[var(--color-border)] text-[var(--color-text-secondary)] bg-black/[0.03]"
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </section>

              {study.tech && study.tech.length > 0 && (
                <section>
                  <h3 className="font-sans text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-primary)] mb-2.5 border-b border-[var(--color-border)] pb-1.5">
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {study.tech.map((tech) => (
                      <span
                        key={tech}
                        className="font-sans text-xs px-3 py-1 border border-[var(--color-border)] rounded-full text-[var(--color-text-secondary)] bg-black/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-primary)] border-b border-[var(--color-text-primary)] pb-0.5 w-fit hover:opacity-60 transition-opacity"
                >
                  View on GitHub <ArrowUpRight size={12} aria-hidden />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function RepoRow({ item }: { item: LanguageLink }) {
  if (item.caseStudy) return <CaseStudyRow item={item} />;
  return <LinkRow item={item} />;
}

function AssignmentRow({ item }: { item: LanguageAssignment }) {
  const statusClass =
    item.status === "Complete"
      ? "text-[var(--color-text-primary)]"
      : item.status === "In Progress"
        ? "text-[var(--color-text-secondary)]"
        : "text-[var(--color-text-secondary)]/60";

  return (
    <li className="border-b border-[var(--color-border)] last:border-0 py-4">
      <a
        href={item.url}
        target="_blank"
        rel="noreferrer"
        className="group block hover:opacity-70 transition-opacity"
      >
        <div className="flex items-baseline justify-between gap-3 mb-1.5">
          <h3 className="font-serif text-lg tracking-tight">{item.title}</h3>
          <span className="flex items-center gap-2 shrink-0">
            <span className={`font-sans text-[10px] uppercase tracking-[0.12em] ${statusClass}`}>
              {item.status}
              {item.grade ? ` · ${item.grade}` : ""}
            </span>
            <ArrowUpRight size={14} className="text-[var(--color-text-secondary)]" aria-hidden />
          </span>
        </div>
        <p className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed mb-2">
          {item.summary}
        </p>
        <p className="font-sans text-[10px] uppercase tracking-[0.1em] text-[var(--color-text-secondary)]">
          {item.topics.join(" · ")}
        </p>
      </a>
    </li>
  );
}

export default function LanguageHubPage() {
  const { langId } = useParams<{ langId: string }>();
  const hub = langId ? getLanguageHub(langId) : undefined;

  if (!hub) {
    return <Navigate to="/#skills" replace />;
  }

  const wide = Boolean(hub.assignments?.length) || hub.id === "cpp";

  return (
    <div className="min-h-screen bg-[#e5e5e5] p-2 md:p-4 lg:p-6">
      <div
        className={`relative w-full bg-[var(--color-bg)] rounded-[1rem] md:rounded-[2rem] overflow-hidden bg-noise shadow-2xl border border-white/50 mx-auto ${
          wide ? "max-w-[720px]" : "max-w-[640px]"
        }`}
      >
        <div className="px-6 md:px-10 py-10 md:py-12">
          <Link
            to="/#skills"
            className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors mb-12"
          >
            <ArrowLeft size={14} aria-hidden /> Expertise
          </Link>

          <header className="mb-10 flex items-start gap-5 md:gap-6">
            <LanguageLogo id={hub.id as LanguageHubId} size={72} className="mt-1" />
            <div className="min-w-0">
              <p
                className="font-sans text-[10px] uppercase tracking-[0.2em] mb-2"
                style={{ color: hub.accent }}
              >
                @{GITHUB_USERNAME}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl tracking-tight leading-none mb-3">{hub.name}</h1>
              <p className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed">{hub.summary}</p>
            </div>
          </header>

          {hub.courses && hub.courses.length > 0 && (
            <section className="mb-8">
              <h2 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-2">
                Course
              </h2>
              <ul>
                {hub.courses.map((item) => (
                  <LinkRow key={item.name} item={item} />
                ))}
              </ul>
            </section>
          )}

          {hub.assignments && hub.assignments.length > 0 && (
            <section className="mb-8">
              <h2 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-2">
                Assignments
              </h2>
              <ul>
                {hub.assignments.map((item) => (
                  <AssignmentRow key={item.title} item={item} />
                ))}
              </ul>
            </section>
          )}

          <section className="mb-8">
            <h2 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-2">
              {hub.reposSectionLabel ?? "GitHub"}
            </h2>
            <ul>
              {hub.github.map((item) => (
                <RepoRow key={item.name} item={item} />
              ))}
            </ul>
            <a
              href={hub.reposProfileUrl ?? GITHUB_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-4 font-sans text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              All repos →
            </a>
          </section>

          {hub.live && hub.live.length > 0 && (
            <section className="mb-8">
              <h2 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-2">
                Live work
              </h2>
              <ul>
                {hub.live.map((item) => (
                  <LinkRow key={item.name} item={item} />
                ))}
              </ul>
            </section>
          )}

          {hub.credentials && hub.credentials.length > 0 && (
            <section>
              <h2 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-2">
                Credentials
              </h2>
              <ul>
                {hub.credentials.map((item) => (
                  <LinkRow key={item.name} item={item} />
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
