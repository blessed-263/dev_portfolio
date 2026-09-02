import { ArrowLeft, ArrowUpRight } from "lucide-react";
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

  const wide = Boolean(hub.assignments?.length);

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
                <LinkRow key={item.name} item={item} />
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
