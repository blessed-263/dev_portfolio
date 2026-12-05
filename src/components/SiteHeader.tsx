import { Link } from "react-router-dom";

type SiteHeaderProps = {
  menuOpen: boolean;
  onMenuToggle: () => void;
  inverted?: boolean;
};

export function SiteHeader({ menuOpen, onMenuToggle, inverted = false }: SiteHeaderProps) {
  const tone = inverted
    ? "text-white"
    : "text-[var(--color-text-primary)]";

  return (
    <header className={`fixed top-0 left-0 right-0 z-[60] flex items-center justify-between px-5 md:px-8 py-5 md:py-6 ${tone}`}>
      <Link
        to="/"
        className="font-display text-[15px] md:text-base font-bold tracking-tight lowercase"
        onClick={() => {
          if (menuOpen) onMenuToggle();
        }}
      >
        #bcodes
      </Link>

      <button
        type="button"
        onClick={onMenuToggle}
        className="font-sans text-[11px] md:text-xs uppercase tracking-[0.18em] hover:opacity-55 transition-opacity"
        aria-expanded={menuOpen}
        aria-controls="site-menu"
      >
        {menuOpen ? "Close" : "Menu"}
      </button>
    </header>
  );
}
