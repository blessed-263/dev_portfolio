import { ArrowLeft, ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { IconBadge } from "../components/IconBadge";
import { getSkillTopic, type TopicCaseStudy, type TopicLink } from "../data/skillTopics";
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

function CaseStudyBody({
  study,
  url,
}: {
  study: TopicCaseStudy;
  url?: string;
}) {
  const linkLabel = url?.includes("github.com")
    ? "View on GitHub"
    : url
      ? "Open link"
      : null;

  return (
    <div className="pb-5 pt-1 flex flex-col gap-6">
      <p className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed">{study.summary}</p>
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
      {url && linkLabel && (
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-primary)] border-b border-[var(--color-text-primary)] pb-0.5 w-fit hover:opacity-60 transition-opacity"
        >
          {linkLabel} <ArrowUpRight size={12} aria-hidden />
        </a>
      )}
    </div>
  );
}

function TopicRow({ item }: { item: TopicLink }) {
  const [open, setOpen] = useState(false);

  if (!item.caseStudy) {
    const content = (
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
            {content}
          </a>
        </li>
      );
    }

    return (
      <li className="flex items-baseline justify-between gap-4 py-3 border-b border-[var(--color-border)] last:border-0">
        {content}
      </li>
    );
  }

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
            <CaseStudyBody study={item.caseStudy} url={item.url} />
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function SkillTopicPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const topic = topicId ? getSkillTopic(topicId) : undefined;
  const [overviewOpen, setOverviewOpen] = useState(true);

  if (!topic) {
    return <Navigate to="/#skills" replace />;
  }

  return (
    <div className="min-h-screen bg-[#e5e5e5] p-2 md:p-4 lg:p-6">
      <div className="relative w-full bg-[var(--color-bg)] rounded-[1rem] md:rounded-[2rem] overflow-hidden bg-noise shadow-2xl border border-white/50 max-w-[720px] mx-auto">
        <div className="px-6 md:px-10 py-10 md:py-12">
          <Link
            to="/#skills"
            className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors mb-12"
          >
            <ArrowLeft size={14} aria-hidden /> Expertise
          </Link>

          <header className="mb-10 flex items-start gap-5 md:gap-6">
            <IconBadge id={topic.id} size={72} className="rounded-2xl mt-1" />
            <div className="min-w-0">
              <p
                className="font-sans text-[10px] uppercase tracking-[0.2em] mb-2"
                style={{ color: topic.accent }}
              >
                @{GITHUB_USERNAME}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl tracking-tight leading-none mb-3">{topic.name}</h1>
              <p className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed">{topic.summary}</p>
            </div>
          </header>

          <section className="mb-8 border border-[var(--color-border)] rounded-sm overflow-hidden">
            <button
              type="button"
              onClick={() => setOverviewOpen((v) => !v)}
              aria-expanded={overviewOpen}
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left bg-[var(--color-bg)] hover:bg-black/[0.02] transition-colors"
            >
              <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-primary)]">
                Overview · Implemented / Learnt / Concepts
              </span>
              <ChevronDown
                size={14}
                className={`text-[var(--color-text-secondary)] transition-transform duration-300 ${
                  overviewOpen ? "rotate-180" : ""
                }`}
                aria-hidden
              />
            </button>
            <AnimatePresence initial={false}>
              {overviewOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-[var(--color-border)]"
                >
                  <div className="px-3">
                    <CaseStudyBody study={topic.caseStudy} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          <section className="mb-8">
            <h2 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-2">
              Courses
            </h2>
            <ul>
              {topic.courses.map((item) => (
                <TopicRow key={item.name} item={item} />
              ))}
            </ul>
          </section>

          {topic.github && topic.github.length > 0 && (
            <section className="mb-8">
              <h2 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-2">
                GitHub
              </h2>
              <ul>
                {topic.github.map((item) => (
                  <TopicRow key={item.name} item={item} />
                ))}
              </ul>
            </section>
          )}

          {topic.live && topic.live.length > 0 && (
            <section>
              <h2 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-2">
                Applied work
              </h2>
              <ul>
                {topic.live.map((item) => (
                  <TopicRow key={item.name} item={item} />
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
