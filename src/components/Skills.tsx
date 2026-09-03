import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { languageHubPath, type LanguageHubId } from "../data/languageHubs";
import { skillTopicPath } from "../data/skillTopics";
import { EducationPanel } from "./EducationPanel";
import { ExperiencePanel } from "./ExperiencePanel";
import { IconBadge } from "./IconBadge";

const PROGRAMMING_LANGUAGE_LINKS: { id: LanguageHubId; label: string }[] = [
  { id: "python", label: "Python" },
  { id: "csharp", label: "C#" },
  { id: "cpp", label: "C++" },
  { id: "frontend", label: "Frontend" },
];

const FRAMEWORK_LINKS = [
  { id: "react", label: "React" },
  { id: "dotnet", label: ".NET" },
  { id: "medusa", label: "MedusaJS" },
  { id: "wordpress", label: "WordPress" },
] as const;

const SYSTEM_LINKS = [
  { id: "backend", label: "Backend Services" },
  { id: "postgresql", label: "PostgreSQL" },
  { id: "mariadb", label: "MariaDB" },
  { id: "resend", label: "Resend" },
] as const;

const SOFTWARE_DEV_LINKS = [
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "simulation-modelling", label: "Simulation Modelling" },
  { id: "github-workflow", label: "GitHub Workflow" },
  { id: "system-architecture", label: "System Architecture" },
  { id: "concept", label: "Concept" },
] as const;

const SPOKEN_LANGUAGE_LINKS = [
  { id: "english", label: "English" },
  { id: "shona", label: "Shona" },
  { id: "ndebele", label: "Ndebele" },
  { id: "venda", label: "Venda" },
  { id: "russian", label: "Russian", sub: "(Intermediate)" },
] as const;

function SkillListItem({
  icon,
  label,
  href,
  sub,
  alignTop,
}: {
  icon: string;
  label: ReactNode;
  href?: string;
  sub?: string;
  alignTop?: boolean;
}) {
  const row = (
    <>
      <IconBadge id={icon} size={36} className={alignTop ? "mt-0.5" : undefined} />
      <span>
        {label}
        {sub && (
          <span className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
            {" "}
            {sub}
          </span>
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <li>
        <Link to={href} className={`flex gap-4 hover:opacity-70 transition-opacity ${alignTop ? "items-start" : "items-center"}`}>
          {row}
        </Link>
      </li>
    );
  }

  return <li className={`flex gap-4 ${alignTop ? "items-start" : "items-center"}`}>{row}</li>;
}

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-12 border-t border-[var(--color-border)]">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-1/3 flex flex-col"
        >
          <h2 className="font-serif text-5xl md:text-6xl tracking-tight leading-none mb-6">Expertise.</h2>
          <span className="w-12 h-[1px] bg-black block mb-6" />
          <p className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-sm mb-16">
            A comprehensive software engineering stack spanning secure backend systems, dynamic frontend experiences,
            cybersecurity awareness, and simulation-driven problem solving.
          </p>
          <EducationPanel />
          <ExperiencePanel />
        </motion.div>

        <div className="w-full lg:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-y-16 gap-x-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] border-b border-[var(--color-border)] pb-4 mb-6">
              Languages
            </h3>
            <ul className="flex flex-col gap-4 font-serif text-xl md:text-2xl text-[var(--color-text-primary)]">
              {PROGRAMMING_LANGUAGE_LINKS.map((lang) => (
                <SkillListItem key={lang.id} icon={lang.id} label={lang.label} href={languageHubPath(lang.id)} />
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] border-b border-[var(--color-border)] pb-4 mb-6">
              Frameworks
            </h3>
            <ul className="flex flex-col gap-4 font-serif text-xl md:text-2xl text-[var(--color-text-primary)]">
              {FRAMEWORK_LINKS.map((item) => (
                <SkillListItem key={item.id} icon={item.id} label={item.label} />
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] border-b border-[var(--color-border)] pb-4 mb-6">
              Systems
            </h3>
            <ul className="flex flex-col gap-4 font-serif text-xl md:text-2xl text-[var(--color-text-primary)]">
              {SYSTEM_LINKS.map((item) => (
                <SkillListItem key={item.id} icon={item.id} label={item.label} />
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] border-b border-[var(--color-border)] pb-4 mb-6">
              Software Dev
            </h3>
            <ul className="flex flex-col gap-4 font-serif text-xl md:text-2xl text-[var(--color-text-primary)]">
              {SOFTWARE_DEV_LINKS.map((item) => (
                <SkillListItem key={item.id} icon={item.id} label={item.label} href={skillTopicPath(item.id)} />
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] border-b border-[var(--color-border)] pb-4 mb-6">
              Leadership
            </h3>
            <ul className="flex flex-col gap-4 font-serif text-xl md:text-2xl text-[var(--color-text-primary)]">
              <SkillListItem icon="leadership" label="Interact Project Director" alignTop />
              <li className="font-sans text-xs leading-relaxed text-[var(--color-text-secondary)] pl-[52px]">
                High school leadership role coordinating service projects and team execution.
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] border-b border-[var(--color-border)] pb-4 mb-6">
              Volunteering
            </h3>
            <ul className="flex flex-col gap-4 font-serif text-xl md:text-2xl text-[var(--color-text-primary)]">
              <SkillListItem icon="volunteering" label="TSU Online" alignTop />
              <li className="font-sans text-xs leading-relaxed text-[var(--color-text-secondary)] pl-[52px]">
                In-person support helping foreign students integrate through translation, documentation guidance,
                orientation, and finding essential places.
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 1.4 }}
          >
            <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] border-b border-[var(--color-border)] pb-4 mb-6">
              Languages
            </h3>
            <ul className="flex flex-col gap-4 font-serif text-xl md:text-2xl text-[var(--color-text-primary)]">
              {SPOKEN_LANGUAGE_LINKS.map((item) => (
                <SkillListItem
                  key={item.id}
                  icon={item.id}
                  label={item.label}
                  sub={"sub" in item ? item.sub : undefined}
                />
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
