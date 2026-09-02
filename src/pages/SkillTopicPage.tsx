import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { IconBadge } from "../components/IconBadge";
import { getSkillTopic, type TopicLink } from "../data/skillTopics";
import { GITHUB_USERNAME } from "../data/devResume";

function TopicRow({ item }: { item: TopicLink }) {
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

export default function SkillTopicPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const topic = topicId ? getSkillTopic(topicId) : undefined;

  if (!topic) {
    return <Navigate to="/#skills" replace />;
  }

  return (
    <div className="min-h-screen bg-[#e5e5e5] p-2 md:p-4 lg:p-6">
      <div className="relative w-full bg-[var(--color-bg)] rounded-[1rem] md:rounded-[2rem] overflow-hidden bg-noise shadow-2xl border border-white/50 max-w-[640px] mx-auto">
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
