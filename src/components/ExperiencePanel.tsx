import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { EXPERIENCE_ROLES } from "../data/experience";

export function ExperiencePanel() {
  const currentRoles = EXPERIENCE_ROLES.filter((r) => r.current);

  return (
    <div className="mt-12">
      <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-4 flex items-center gap-2">
        <span className="w-4 h-[1px] bg-[var(--color-border)]" />
        Experience
      </h3>

      <h4 className="font-serif text-2xl md:text-3xl text-[var(--color-text-primary)] tracking-tight mb-2">
        Building in public & private
      </h4>
      <p className="font-sans text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4 max-w-md">
        Solo product engineering, web design services, and a tech co-founder seat — plus earlier STEM teaching.
      </p>

      <ul className="mb-5 space-y-2">
        {currentRoles.map((role) => (
          <li key={role.id} className="flex items-center gap-2.5 font-sans text-sm text-[var(--color-text-primary)]">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: role.accent }}
              aria-hidden
            />
            <span>
              <span className="font-medium">{role.title}</span>
              <span className="text-[var(--color-text-secondary)]"> · {role.organization}</span>
            </span>
          </li>
        ))}
      </ul>

      <Link
        to="/experience"
        className="group inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-primary)] border border-[var(--color-border)] px-3 py-2 rounded-full hover:bg-black hover:text-white transition-colors duration-300"
      >
        View timeline
        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </Link>
    </div>
  );
}
