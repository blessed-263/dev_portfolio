import { Link } from "react-router-dom";
import { PROFILE } from "../data/devResume";

export function SiteFooter() {
  return (
    <footer className="px-5 md:px-8 py-10 md:py-12 border-t border-[var(--color-border)] mt-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <Link to="/" className="font-display text-2xl md:text-3xl tracking-tight lowercase">
          #bcodes
        </Link>

        <div className="flex flex-wrap gap-6 font-sans text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-secondary)]">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-[var(--color-text-primary)] transition-colors">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--color-text-primary)] transition-colors">
            LinkedIn
          </a>
          <Link to="/contact" className="hover:text-[var(--color-text-primary)] transition-colors">
            Contact
          </Link>
          <span>© {new Date().getFullYear()} — All rights reserved ®</span>
        </div>
      </div>
    </footer>
  );
}
