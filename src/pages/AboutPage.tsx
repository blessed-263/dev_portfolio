import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { PROFILE, CV_SUMMARY } from "../data/devResume";
import { PROJECTS } from "../data/projects";
import { SiteLayout } from "../layouts/SiteLayout";

const ease = [0.22, 1, 0.36, 1] as const;

const FAQ = [
  {
    q: "What do you build?",
    tag: "Services",
    a: "Full-stack web apps, event platforms, operational dashboards, and client-facing product sites — with a backend bias toward C#, .NET, APIs, and solid React frontends.",
  },
  {
    q: "Are you available for work?",
    tag: "Availability",
    a: PROFILE.availability,
  },
  {
    q: "Where are you based?",
    tag: "Location",
    a: `Based in ${PROFILE.location}. Open to remote collaboration across time zones.`,
  },
  {
    q: "Can you handle design and development?",
    tag: "Workflow",
    a: "Yes. I ship both interface polish and production systems — auth, payments, media pipelines, and deployment — without splitting the work across a large team.",
  },
  {
    q: "What does your process look like?",
    tag: "Process",
    a: "Clarify the problem, shape a focused MVP, build in tight iterations, then harden for real users. You get working software early, not just decks.",
  },
] as const;

const SERVICES = [
  "Full-stack development",
  "Product UI / UX",
  "API & backend systems",
  "Event & ticketing platforms",
  "Auth & payments",
  "Client proposal sites",
] as const;

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <SiteLayout>
      <div className="px-5 md:px-8 pb-20">
        <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-6">
          about
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="font-display text-[7.5vw] md:text-5xl lg:text-6xl tracking-tight leading-[1.12] max-w-5xl mb-16 md:mb-24"
        >
          #bcodes is the practice of {PROFILE.name} — a software engineering student and full-stack developer
          shipping live platforms for events, logistics, housing, elections, and labs. Precision in systems.
          Clarity in interfaces.
        </motion.h1>

        <section className="mb-20 md:mb-28">
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-6">
            selected work
          </p>
          <ul className="border-t border-[var(--color-border)]">
            {PROJECTS.map((project) => (
              <li
                key={project.title}
                className="grid grid-cols-[1fr_auto] md:grid-cols-[1.4fr_1fr_auto] gap-3 md:gap-6 items-baseline py-4 border-b border-[var(--color-border)] font-sans text-sm"
              >
                <span className="uppercase tracking-[0.06em]">{project.title}</span>
                <span className="hidden md:block text-[var(--color-text-secondary)]">{project.category}</span>
                <span className="text-[var(--color-text-secondary)] tabular-nums">{project.year}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-20 md:mb-28">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[22vw] sm:text-8xl md:text-9xl leading-[0.85] tracking-tighter lowercase mb-6">
              bn
              <span className="text-[var(--color-text-secondary)]">.</span>
              <br />
              co
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-8">
            <p className="font-sans text-base md:text-lg leading-relaxed text-[var(--color-text-primary)]/85 max-w-xl">
              Based in {PROFILE.location}. {CV_SUMMARY.slice(0, 280)}…
            </p>
            <p className="font-sans text-sm text-[var(--color-text-secondary)] max-w-md">
              {PROFILE.education}
            </p>
            <div className="flex flex-wrap gap-4 font-sans text-[10px] uppercase tracking-[0.16em]">
              <Link to="/experience" className="border-b border-[var(--color-text-primary)] pb-0.5">
                Experience
              </Link>
              <Link to="/works" className="border-b border-[var(--color-border)] pb-0.5 hover:border-[var(--color-text-primary)] transition-colors">
                All work
              </Link>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="border-b border-[var(--color-border)] pb-0.5 hover:border-[var(--color-text-primary)] transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20 md:mb-28">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-5">
              services
            </p>
            <ul className="space-y-2">
              {SERVICES.map((item) => (
                <li key={item} className="font-sans text-sm lowercase text-[var(--color-text-primary)]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-5">
              focus
            </p>
            <ul className="space-y-2 font-sans text-sm lowercase text-[var(--color-text-primary)]">
              <li>C# / .NET backends</li>
              <li>React product UI</li>
              <li>System design</li>
              <li>Auth & payments</li>
              <li>Operational tooling</li>
            </ul>
          </div>
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-5">
              social
            </p>
            <ul className="space-y-2 font-sans text-sm lowercase">
              <li>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:opacity-55 transition-opacity">
                  github
                </a>
              </li>
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:opacity-55 transition-opacity">
                  linkedin
                </a>
              </li>
              <li>
                <a href={`mailto:${PROFILE.email}`} className="hover:opacity-55 transition-opacity">
                  email
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-20 md:mb-28">
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-6">
            frequently asked questions
          </p>
          <div className="border-t border-[var(--color-border)]">
            {FAQ.map((item, index) => {
              const open = openFaq === index;
              return (
                <div key={item.q} className="border-b border-[var(--color-border)]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : index)}
                    className="w-full flex items-start justify-between gap-6 py-5 text-left"
                  >
                    <span className="font-sans text-base md:text-lg">{item.q}</span>
                    <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-secondary)] shrink-0 pt-1">
                      {item.tag}
                    </span>
                  </button>
                  <div className="faq-answer" data-open={open}>
                    <div>
                      <p className="pb-5 max-w-2xl font-sans text-sm leading-relaxed text-[var(--color-text-secondary)]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="pt-4">
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-6">
            contact
          </p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight leading-tight max-w-2xl mb-8">
            Dedicated to shipping clear, production-grade work. Reach out for projects, internships, or collaboration.
          </h2>
          <Link
            to="/contact"
            className="inline-flex font-sans text-[11px] uppercase tracking-[0.16em] border-b border-[var(--color-text-primary)] pb-1"
          >
            Start a project
          </Link>
        </section>
      </div>
    </SiteLayout>
  );
}
