import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { SiteMenu } from "../components/SiteMenu";
import { useLenis } from "../hooks/useLenis";

type SiteLayoutProps = {
  children: ReactNode;
  showFooter?: boolean;
  /** Skip smooth scroll — e.g. when a hero owns wheel/touch input */
  disableLenis?: boolean;
  /** Light text over a dark full-bleed surface */
  inverted?: boolean;
  /** Drop main top padding so a hero can fill the viewport under the fixed header */
  fullBleed?: boolean;
};

export function SiteLayout({
  children,
  showFooter = true,
  disableLenis = false,
  inverted = false,
  fullBleed = false,
}: SiteLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || disableLenis ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, disableLenis]);

  useLenis(!reduceMotion && !menuOpen && !disableLenis);

  return (
    <div
      className={`min-h-screen flex flex-col ${
        inverted
          ? "bg-[#111111] text-white"
          : "bg-[var(--color-bg)] text-[var(--color-text-primary)]"
      }`}
    >
      <SiteHeader
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((v) => !v)}
        inverted={inverted || menuOpen}
      />
      <SiteMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className={`flex-1 ${fullBleed ? "" : "pt-[4.5rem] md:pt-20"}`}>{children}</main>
      {showFooter ? <SiteFooter /> : null}
    </div>
  );
}
